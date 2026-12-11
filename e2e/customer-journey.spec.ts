import { expect, test } from '@playwright/test';

test('main customer journey works without browser errors', async ({ page, isMobile }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const firstPartyRequestFailures: string[] = [];
  const contactResponseStatuses: number[] = [];
  const assetEncodings: string[] = [];

  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    if (
      message.text() ===
      'Failed to load resource: the server responded with a status of 503 (Service Unavailable)'
    ) {
      return;
    }
    consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('requestfailed', (request) => {
    if (request.url().startsWith('http://127.0.0.1:4173/')) {
      firstPartyRequestFailures.push(`${request.method()} ${request.url()}`);
    }
  });
  await page.route('https://fonts.googleapis.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/css', body: '' })
  );
  await page.route('https://fonts.gstatic.com/**', (route) =>
    route.fulfill({ status: 200, body: '' })
  );
  await page.route('**/api/health', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: true,
        ready: true,
        directDeliveryConfigured: false,
        missingConfiguration: [],
      }),
    })
  );
  page.on('response', (response) => {
    if (response.url().endsWith('/api/contact')) {
      contactResponseStatuses.push(response.status());
    }
    if (/\/assets\/index-[^/]+\.(?:js|css)$/.test(response.url())) {
      assetEncodings.push(response.headers()['content-encoding'] ?? '');
    }
  });

  await page.goto('/');
  await expect(page).toHaveTitle(/ZoGebouwd/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('#werkwijze ol > li')).toHaveCount(4);
  await expect(
    page.getByRole('button', { name: /Privacyverklaring.*nog maken/i })
  ).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator('#header-brand-link img')
        .evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)
    )
    .toBe(true);
  const robotsResponse = await page.request.get('/robots.txt');
  expect(robotsResponse.status()).toBe(200);
  expect(await robotsResponse.text()).toContain('User-agent: *');

  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigatiemenu' }).click();
    const mobileMenu = page.getByRole('dialog', { name: 'Mobiel navigatiemenu' });
    await expect(mobileMenu).toBeVisible();
    await mobileMenu.getByRole('link', { name: 'Werkwijze' }).click();
    await expect(page).toHaveURL(/#werkwijze$/);
    await expect(mobileMenu).toBeHidden();
  } else {
    await page
      .getByRole('navigation', { name: 'Hoofdnavigatie' })
      .getByRole('link', { name: 'Werkwijze' })
      .click();
    await expect(page).toHaveURL(/#werkwijze$/);
  }

  const advisorButton = page.getByRole('button', { name: 'Bekijk mijn pakketadvies' });
  await expect(advisorButton).toHaveAttribute('aria-controls', 'keuzehulp');
  await expect(page.locator('#keuzehulp')).toBeAttached();
  await advisorButton.click();
  const questionGroups = page.getByRole('radiogroup');
  for (let index = 0; index < (await questionGroups.count()); index += 1) {
    await questionGroups.nth(index).getByRole('radio').first().click();
  }
  await expect(page.locator('#advisor-result')).toBeVisible();

  const firstFaqQuestion = page.locator('[id^="faq-btn-"]').first();
  await firstFaqQuestion.click();
  await expect(firstFaqQuestion).toHaveAttribute('aria-expanded', 'false');
  await firstFaqQuestion.click();
  await expect(firstFaqQuestion).toHaveAttribute('aria-expanded', 'true');

  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        status: 'not_configured',
        reason: 'no_transport_configured',
        message:
          'Je aanvraag is niet verzonden omdat automatische verzending niet is ingesteld.',
        inquiry: {
          subject: 'Contactaanvraag ZoGebouwd',
          body: 'Testbericht uit de geautomatiseerde browsertest.',
          emailHref: 'mailto:info@zogebouwd.nl',
          whatsappHref: '',
        },
      }),
    })
  );
  await page.locator('#contact-name').fill('A');
  await page.locator('#contact-reply-to').fill('geen-email');
  await page.locator('#contact-submit-btn').click();
  await expect(page.locator('#contact-name-error')).toBeVisible();
  await expect(page.locator('#contact-reply-to-error')).toBeVisible();

  await page.locator('#contact-name').fill('Test Bezoeker');
  await page.locator('#contact-reply-to').fill('test@example.nl');
  await page.locator('#contact-submit-btn').click();
  await expect(page.locator('#contact-form-confirmation')).toContainText(
    'niet verzonden'
  );
  await expect(page.locator('#prepared-email-btn')).toBeVisible();
  expect(contactResponseStatuses).toEqual([503]);
  await expect(page.locator('#contact-form-confirmation')).not.toContainText(
    'Rechtstreeks verzonden'
  );

  await page.locator('#contact-privacy-btn').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('#privacy-dialog-title')).toBeVisible();

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(firstPartyRequestFailures).toEqual([]);
  expect(assetEncodings.some((encoding) => encoding === 'gzip' || encoding === 'br')).toBe(
    true
  );
});
