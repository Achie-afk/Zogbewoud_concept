import 'dotenv/config';
import compression from 'compression';
import express from 'express';
import https from 'node:https';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import type { Request, Response } from 'express';
import { siteContent } from './src/data/siteContent.ts';
import {
  buildContactInquiryMessage,
  sanitizeSingleLine,
  validateContactInquiry,
  type ContactSubmissionResponse,
  type PackageRecommendation,
} from './src/utils/zogebouwd.ts';
import { isPublicIpAddress, resolvePublicWebhookAddress } from './src/utils/outboundWebhook.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const IS_COMPILED_SERVER = path.basename(path.dirname(import.meta.filename)) === 'dist';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, number[]>();

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  const ipType = net.isIP(lower);
  return ipType !== 0 && !isPublicIpAddress(lower);
}

function validateOutboundWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (
      parsed.protocol !== 'https:' ||
      parsed.username ||
      parsed.password ||
      (parsed.port !== '' && parsed.port !== '443')
    ) {
      return null;
    }
    if (!parsed.hostname || isPrivateOrLoopbackHost(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function hasResendTransport(): boolean {
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() ?? '';
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() ?? '';
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      EMAIL_PATTERN.test(toEmail) &&
      EMAIL_PATTERN.test(fromEmail)
  );
}

function getTrustedProxyHops(): number | null {
  const raw = process.env.TRUST_PROXY_HOPS?.trim();
  if (!raw || !/^\d+$/.test(raw)) return null;
  const hops = Number(raw);
  return Number.isSafeInteger(hops) ? hops : null;
}

function getPublicSiteUrl(): URL | null {
  try {
    const raw = process.env.PUBLIC_SITE_URL?.trim();
    if (!raw) return null;
    const parsed = new URL(raw);
    if (
      parsed.protocol !== 'https:' ||
      parsed.username ||
      parsed.password ||
      parsed.pathname !== '/' ||
      parsed.search ||
      parsed.hash
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getSafeWebhookUrl(): URL | null {
  const raw = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!raw) return null;
  return validateOutboundWebhookUrl(raw);
}

function isDirectDeliveryConfigured(): boolean {
  return hasResendTransport() || getSafeWebhookUrl() !== null;
}

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === 'production' || IS_COMPILED_SERVER;
}

function getMissingProductionConfiguration(): string[] {
  const missing: string[] = [];
  if (!getPublicSiteUrl()) missing.push('PUBLIC_SITE_URL');
  if (getTrustedProxyHops() === null) missing.push('TRUST_PROXY_HOPS');
  if (!isDirectDeliveryConfigured()) {
    missing.push('RESEND_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL or CONTACT_WEBHOOK_URL');
  }
  return missing;
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(clientKey) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(clientKey, timestamps);
  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets.entries()) {
      const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }
  return true;
}

function normalizeRecommendation(raw: unknown): PackageRecommendation | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Record<string, unknown>;
  const packageName =
    typeof candidate.packageName === 'string'
      ? sanitizeSingleLine(candidate.packageName, 80)
      : '';
  const priceIndication =
    typeof candidate.priceIndication === 'string'
      ? sanitizeSingleLine(candidate.priceIndication, 80)
      : '';
  const maintenanceLabel =
    typeof candidate.maintenanceLabel === 'string'
      ? sanitizeSingleLine(candidate.maintenanceLabel, 120)
      : '';

  if (!packageName || !priceIndication) return null;

  return {
    tierId:
      candidate.tierId === 'business' || candidate.tierId === 'maatwerk'
        ? candidate.tierId
        : 'start',
    packageName,
    priceIndication,
    durationIndication: '',
    maintenanceLabel: maintenanceLabel || 'Voorkeur later bespreken',
    maintenanceNote: '',
    summary: '',
    answerSummary: [],
    reasons: [],
    timelineCaveat: null,
    disclaimer: '',
  };
}

async function deliverViaResend(subject: string, body: string, replyTo: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !toEmail || !fromEmail) return false;

  const isEmailReply = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(replyTo);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      ...(isEmailReply ? { reply_to: replyTo } : {}),
      subject,
      text: body,
    }),
    signal: AbortSignal.timeout(8000),
  });

  return response.ok;
}

async function deliverViaWebhook(
  webhookUrl: URL,
  payload: {
    subject: string;
    body: string;
    name: string;
    replyTo: string;
    packageChoice: string;
    message: string;
  }
): Promise<boolean> {
  const destination = await resolvePublicWebhookAddress(webhookUrl.hostname);
  if (!destination) {
    throw new Error('Webhook host did not resolve exclusively to public IP addresses.');
  }

  const body = JSON.stringify({
    source: 'zogebouwd-website',
    submittedAt: new Date().toISOString(),
    ...payload,
  });

  return new Promise<boolean>((resolve, reject) => {
    const request = https.request(
      webhookUrl,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
        signal: AbortSignal.timeout(8000),
        lookup: (_hostname, _options, callback) =>
          callback(null, destination.address, destination.family),
      },
      (response) => {
        response.resume();
        response.once('end', () =>
          resolve(response.statusCode !== undefined && response.statusCode >= 200 && response.statusCode < 300)
        );
      }
    );
    request.once('error', reject);
    request.end(body);
  });
}

export interface CreateAppOptions {
  serveFrontend?: boolean;
}

export async function createApp(options: CreateAppOptions = {}) {
  const { serveFrontend = true } = options;
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', getTrustedProxyHops() ?? false);
  app.use(compression());

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'self' https://aistudio.google.com",
        "object-src 'none'",
        isProductionRuntime() ? "script-src 'self'" : "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: https:",
        `connect-src 'self'${isProductionRuntime() ? '' : ' ws: wss:'}`,
      ].join('; ')
    );
    if (isProductionRuntime() && _req.secure) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    }
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const directDeliveryConfigured = isDirectDeliveryConfigured();
    const missingConfiguration = isProductionRuntime()
      ? getMissingProductionConfiguration()
      : [];
    const ready = missingConfiguration.length === 0;
    res.status(ready ? 200 : 503).json({
      ok: ready,
      ready,
      directDeliveryConfigured,
      missingConfiguration,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      const rateLimitResponse: ContactSubmissionResponse = {
        ok: false,
        status: 'failed',
        reason: 'rate_limited',
        message:
          'Te veel aanvragen achter elkaar. Wacht enkele minuten of stuur direct een e-mail naar info@zogebouwd.nl.',
      };
      res.status(429).json(rateLimitResponse);
      return;
    }

    const bodyObj =
      req.body && typeof req.body === 'object'
        ? (req.body as Record<string, unknown>)
        : {};

    const honeypot = typeof bodyObj.website === 'string' ? bodyObj.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        status: 'prepared',
        reason: 'ignored',
      } satisfies ContactSubmissionResponse);
      return;
    }

    const name = typeof bodyObj.name === 'string' ? sanitizeSingleLine(bodyObj.name, 120) : '';
    const replyTo =
      typeof bodyObj.replyTo === 'string' ? sanitizeSingleLine(bodyObj.replyTo, 160) : '';
    const packageChoice =
      typeof bodyObj.packageChoice === 'string'
        ? sanitizeSingleLine(bodyObj.packageChoice, 140)
        : 'Algemene kennismaking';
    const message =
      typeof bodyObj.message === 'string'
        ? bodyObj.message.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim().slice(0, 2000)
        : '';
    const attachedAdvice = normalizeRecommendation(bodyObj.attachedAdvice);

    const validationErrors = validateContactInquiry({ name, replyTo });
    if (Object.keys(validationErrors).length > 0) {
      res.status(400).json({
        ok: false,
        status: 'failed',
        errors: validationErrors,
        message: 'Controleer de gemarkeerde velden voordat je het bericht verstuurt.',
      } satisfies ContactSubmissionResponse);
      return;
    }

    const built = buildContactInquiryMessage(
      { name, replyTo, packageChoice, message },
      attachedAdvice,
      { whatsappPhone: siteContent.contact.whatsapp.phoneNumber }
    );
    const safeSubject = sanitizeSingleLine(built.subject, 160);

    try {
      if (hasResendTransport()) {
        const sent = await deliverViaResend(safeSubject, built.body, replyTo);
        if (sent) {
          res.status(200).json({
            ok: true,
            status: 'sent',
            channel: 'email',
            message:
              'Je aanvraag is rechtstreeks verstuurd naar Ahmad en Abdulkarim.',
          } satisfies ContactSubmissionResponse);
          return;
        }
        console.error('Contact email transport returned non-OK status.');
        res.status(502).json({
          ok: false,
          status: 'failed',
          reason: 'delivery_fallback',
          message:
            'Je aanvraag is niet verzonden. Gebruik een van de alternatieve contactmogelijkheden hieronder.',
          inquiry: built,
        } satisfies ContactSubmissionResponse);
        return;
      }

      const webhookUrl = getSafeWebhookUrl();
      if (webhookUrl) {
        const sent = await deliverViaWebhook(webhookUrl, {
          subject: safeSubject,
          body: built.body,
          name,
          replyTo,
          packageChoice,
          message,
        });
        if (sent) {
          res.status(200).json({
            ok: true,
            status: 'sent',
            channel: 'webhook',
            message:
              'Je aanvraag is rechtstreeks verstuurd naar Ahmad en Abdulkarim.',
          } satisfies ContactSubmissionResponse);
          return;
        }
        console.error('Contact webhook transport returned non-OK status.');
        res.status(502).json({
          ok: false,
          status: 'failed',
          reason: 'delivery_fallback',
          message:
            'Je aanvraag is niet verzonden. Gebruik een van de alternatieve contactmogelijkheden hieronder.',
          inquiry: built,
        } satisfies ContactSubmissionResponse);
        return;
      }

      res.status(503).json({
        ok: false,
        status: 'not_configured',
        reason: 'no_transport_configured',
        message:
          'Je aanvraag is niet verzonden omdat automatische verzending niet is ingesteld. Gebruik een van de alternatieve contactmogelijkheden hieronder.',
        inquiry: built,
      } satisfies ContactSubmissionResponse);
    } catch {
      console.error('Contact delivery encountered a network or timeout error.');
      res.status(502).json({
        ok: false,
        status: 'failed',
        reason: 'delivery_fallback',
        message:
          'Je aanvraag is niet verzonden. Gebruik een van de alternatieve contactmogelijkheden hieronder.',
        inquiry: built,
      } satisfies ContactSubmissionResponse);
    }
  });

  if (serveFrontend) {
    if (isProductionRuntime()) {
      const distDir = IS_COMPILED_SERVER
        ? path.dirname(import.meta.filename)
        : path.resolve(import.meta.dirname, 'dist');
      if (fs.existsSync(distDir)) {
        app.use(express.static(distDir, { index: false }));
        app.get('*', (req: Request, res: Response) => {
          if (req.path.startsWith('/api/') || path.extname(req.path)) {
            res.sendStatus(404);
            return;
          }
          res.sendFile(path.join(distDir, 'index.html'));
        });
      }
    } else {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    }
  }

  return app;
}

const isEntrypoint =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(import.meta.filename);

if (isEntrypoint) {
  createApp()
    .then((app) => {
      app.listen(PORT, HOST, () => {
        console.log(`ZoGebouwd server running on http://${HOST}:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start ZoGebouwd server:', err);
      process.exit(1);
    });
}
