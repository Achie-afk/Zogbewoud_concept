# ZG-53 Lighthouse measurements

Lighthouse was run against the production build served locally at
`http://127.0.0.1:4173`. Both runs reported no browser console errors when the
health endpoint was ready. The temporary server used placeholder HTTPS
configuration only to satisfy the local readiness check; no email was sent and
no production URL or credentials were tested.

## Scores

| Device | Measurement | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Desktop | Before | 89 | 94 | 100 | 92 |
| Desktop | After | 99 | 94 | 100 | 100 |
| Mobile | Before | 63 | 90 | 100 | 92 |
| Mobile | After | 76 | 90 | 100 | 100 |

## Timing metrics

| Device | Measurement | First Contentful Paint | Largest Contentful Paint | Speed Index | Total Blocking Time |
| --- | --- | ---: | ---: | ---: | ---: |
| Desktop | Before | 1.0 s | 1.5 s | 1.6 s | 140 ms |
| Desktop | After | 0.2 s | 0.7 s | 0.9 s | 70 ms |
| Mobile | Before | 3.8 s | 5.9 s | 3.8 s | 320 ms |
| Mobile | After | 1.9 s | 3.3 s | 2.0 s | 590 ms |

## Notes and remaining findings

- The before run used Lighthouse 12.8.2 and the after run used 13.7.0. Scores
  and timings are therefore indicative, not a strict controlled comparison.
- Desktop performance increased from 89 to 99; mobile increased from 63 to 76.
  First paint, largest contentful paint, and speed index improved on both
  devices. Mobile total blocking time increased from 320 ms to 590 ms and
  remains an area to investigate.
- SEO increased from 92 to 100. The production SEO build with a test origin
  emitted canonical and sitemap metadata; a preview build emitted `noindex`
  and disallowed crawling; a build without a site URL emitted no placeholder
  canonical or sitemap.
- Lighthouse still reports accessibility findings for list structure and
  label/name matching; mobile also reports color contrast. The accessibility
  scores did not improve in these runs.
- The production configuration, real contact delivery, and production domain
  were not verified. These local measurements do not establish deployment
  readiness.
