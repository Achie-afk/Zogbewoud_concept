import React from 'react';
import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { MagneticButton, Reveal } from './InteractiveElements';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;

  return (
    <section
      id={contact.id}
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            className="rounded-3xl border p-8 sm:p-12 lg:p-14"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <h2 id="contact-heading" className="max-w-xl" style={{ color: 'var(--ink)' }}>
              {contact.title}
            </h2>

            {/* TODO: Vul de echte reactietijd in werkdagen in */}
            <p
              className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--ink-muted)' }}
            >
              {contact.subtitlePrefix}
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                {contact.responseTimePlaceholder}
              </span>
              {contact.subtitleSuffix}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={contact.email.href}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap transition-opacity duration-150 hover:opacity-95"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contact.email.label}</span>
              </MagneticButton>

              {/* TODO: Vervang het WhatsApp-nummer 31600000000 door het echte nummer */}
              <MagneticButton
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border px-6 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors duration-150"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: 'var(--ink)',
                  color: 'var(--ink)',
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contact.whatsapp.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
              </MagneticButton>
            </div>

            <div
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>E-mail: {contact.email.address}</span>
              <span aria-hidden="true">·</span>
              {/* TODO: Vervang de WhatsApp-plaatshouder door het echte 06-nummer */}
              <span>WhatsApp: {contact.whatsapp.displayPlaceholder}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
