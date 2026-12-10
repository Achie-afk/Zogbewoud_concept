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
| Desktop | After (Lighthouse 13.7.0) | 99 | 94 | 100 | 100 |
| Desktop | Follow-up (Lighthouse 12.8.2) | 99 | 100 | 100 | 100 |
| Mobile | Before | 63 | 90 | 100 | 92 |
| Mobile | After (Lighthouse 13.7.0) | 76 | 90 | 100 | 100 |
| Mobile | Follow-up (Lighthouse 12.8.2) | 85 | 100 | 100 | 100 |

## Timing metrics

| Device | Measurement | First Contentful Paint | Largest Contentful Paint | Speed Index | Total Blocking Time |
| --- | --- | ---: | ---: | ---: | ---: |
| Desktop | Before | 1.0 s | 1.5 s | 1.6 s | 140 ms |
| Desktop | After (Lighthouse 13.7.0) | 0.2 s | 0.7 s | 0.9 s | 70 ms |
| Desktop | Follow-up (Lighthouse 12.8.2) | 0.4 s | 0.9 s | 0.9 s | 80 ms |
| Mobile | Before | 3.8 s | 5.9 s | 3.8 s | 320 ms |
| Mobile | After (Lighthouse 13.7.0) | 1.9 s | 3.3 s | 2.0 s | 590 ms |
| Mobile | Follow-up (Lighthouse 12.8.2) | 1.9 s | 3.5 s | 1.9 s | 270 ms |

## Notes and remaining findings

- The original before run used Lighthouse 12.8.2; its first after run used
  13.7.0. The follow-up used 12.8.2 again. Browser execution mode and machine
  load also differed, so all comparisons remain indicative rather than a
  controlled benchmark.
- The follow-up Lighthouse run reports accessibility 100 on desktop and
  mobile. The earlier list structure, label/name, and mobile contrast audits
  no longer appear.
- In the follow-up, mobile performance was 85 and total blocking time was
  270 ms, compared with the recorded baseline of 63 and 320 ms. The previous
  13.7.0 run's 590 ms total blocking time is retained above for transparency.
- SEO increased from 92 to 100. The production SEO build with a test origin
  emitted canonical and sitemap metadata; a preview build emitted `noindex`
  and disallowed crawling; a build without a site URL emitted no placeholder
  canonical or sitemap.
- The production configuration, real contact delivery, and production domain
  were not verified. These local measurements do not establish deployment
  readiness.
