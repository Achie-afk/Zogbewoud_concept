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
      if (
        request.url().endsWith('/videos/hero-logo-blue.mp4') &&
        request.failure()?.errorText === 'net::ERR_ABORTED'
      ) {
        return;
      }
      firstPartyRequestFailures.push(
        `${request.method()} ${request.url()} (${request.failure()?.errorText ?? 'unknown error'})`
      );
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
  await expect
    .poll(() =>
      page.locator('#top video').evaluate((video: HTMLVideoElement) => video.readyState)
    )
    .toBeGreaterThanOrEqual(1);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(firstPartyRequestFailures).toEqual([]);
  expect(assetEncodings.some((encoding) => encoding === 'gzip' || encoding === 'br')).toBe(
    true
  );
});

test('homepage hero presents one clear message and directs visitors to contact', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const hero = page.locator('#top');
  await expect(hero.getByText('WEBDESIGN · ZEELAND', { exact: true })).toBeVisible();
  await expect(
    hero.getByRole('heading', {
      level: 1,
      name: 'Jouw bedrijf verdient een sterke online uitstraling.',
    })
  ).toBeVisible();
  await expect(
    hero.getByText(
      'Wij ontwerpen en bouwen professionele websites die passen bij jouw onderneming.',
      { exact: true }
    )
  ).toBeVisible();

  const contactCta = hero.getByRole('link', { name: 'Bespreek jouw website' });
  await expect(contactCta).toHaveAttribute('href', '#contact');
  await expect(hero.getByRole('link')).toHaveCount(1);
  await expect(hero.locator('[id^="hero-preview-tab-"]')).toHaveCount(0);
  await expect(hero.locator('[id^="hero-demo-page-"]')).toHaveCount(0);

  await contactCta.click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact')).toBeVisible();
});

test('hero background video fills the hero behind corner-aligned copy and restarts every 30 seconds', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('/');

  const hero = page.locator('#top');
  const video = page.locator('#top video');
  await expect(video).toBeVisible();
  const heroBox = await hero.boundingBox();
  const copyBox = await page.getByTestId('hero-copy').boundingBox();
  const videoBox = await video.boundingBox();
  const contactCtaBox = await hero
    .getByRole('link', { name: 'Bespreek jouw website' })
    .boundingBox();
  if (!heroBox || !copyBox || !videoBox || !contactCtaBox) {
    throw new Error('Hero layout bounds are unavailable');
  }
  expect(videoBox.x).toBe(heroBox.x);
  expect(videoBox.y).toBe(heroBox.y + 68);
  expect(videoBox.width).toBe(heroBox.width);
  expect(videoBox.y + videoBox.height).toBe(heroBox.y + heroBox.height);
  expect(copyBox.y).toBeLessThan(heroBox.y + 180);
  expect(copyBox.y + copyBox.height).toBeLessThan(contactCtaBox.y);
  expect(contactCtaBox.x).toBeCloseTo(copyBox.x, 0);
  expect(contactCtaBox.y + contactCtaBox.height).toBeGreaterThan(
    heroBox.y + heroBox.height - 100
  );
  await expect(video).toHaveJSProperty('muted', true);
  await expect(video).toHaveAttribute('playsinline', '');
  await expect(video).not.toHaveAttribute('loop', '');
  await expect(video.locator('source')).toHaveAttribute(
    'src',
    '/videos/hero-logo-blue.mp4'
  );
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.readyState))
    .toBeGreaterThanOrEqual(1);

  const duration = await video.evaluate((element: HTMLVideoElement) => element.duration);
  expect(duration).toBeGreaterThan(9);
  expect(duration).toBeLessThan(11);

  await video.evaluate((element: HTMLVideoElement) => {
    element.currentTime = 5;
  });
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
    .toBeGreaterThan(4);

  await page.clock.fastForward(30_000);
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
    .toBeLessThan(1);
});

test('hero respects reduced-motion preference without loading its background video', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const hero = page.locator('#top');
  await expect(hero.locator('video')).toHaveCount(0);
  await expect(hero.getByRole('heading', {
    name: 'Jouw bedrijf verdient een sterke online uitstraling.',
  })).toBeVisible();
});

test('portfolio shows three featured concepts and reveals the remaining examples accessibly', async ({
  page,
}) => {
  await page.goto('/#voorbeelden');

  const portfolio = page.locator('#voorbeelden');
  await expect(portfolio.getByRole('article')).toHaveCount(3);
  await expect(
    portfolio.getByRole('heading', { name: 'Koffiebar De Kade' })
  ).toBeVisible();
  await expect(
    portfolio.getByRole('heading', { name: 'Bloemerij Lies' })
  ).toBeVisible();
  await expect(
    portfolio.getByRole('heading', { name: 'Rijwielhuis Aan de Haven' })
  ).toBeVisible();
  await expect(
    portfolio.getByRole('heading', { name: 'Bakkerij Het Ovenhuis' })
  ).toBeHidden();
  await expect(portfolio.getByRole('group', { name: /filter/i })).toHaveCount(0);

  const firstImage = portfolio.locator('img').first();
  await expect(firstImage).toHaveAttribute('alt', /koffiebar/i);
  await expect(firstImage).toHaveAttribute('srcset', /480w/);

  const showMore = portfolio.locator('#examples-show-more');
  await expect(showMore).toHaveAttribute('aria-expanded', 'false');
  await expect(showMore).toHaveAttribute('aria-controls', 'additional-projects');
  await expect(portfolio.locator('#additional-projects')).toBeHidden();

  await showMore.focus();
  await page.keyboard.press('Enter');
  await expect(showMore).toHaveAttribute('aria-expanded', 'true');
  await expect(portfolio.getByRole('article')).toHaveCount(6);
  await expect(
    portfolio.getByRole('heading', { name: 'Bakkerij Het Ovenhuis' })
  ).toBeVisible();
  await expect(
    portfolio.getByRole('heading', { name: 'Schildersbedrijf De Schelde' })
  ).toBeVisible();
  await expect(
    portfolio.getByRole('heading', { name: 'Kustverblijf Duinzicht' })
  ).toBeVisible();

  const firstDetails = portfolio.locator('details').first();
  await firstDetails.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(firstDetails).toHaveAttribute('open', '');
  await expect(firstDetails.getByText('Projectdoel')).toBeVisible();

  await showMore.focus();
  await page.keyboard.press('Enter');
  await expect(showMore).toHaveAttribute('aria-expanded', 'false');
  await expect(portfolio.getByRole('article')).toHaveCount(3);
});
