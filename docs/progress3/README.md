# Show Progress 3: out-of-service-period notice

## Issue
When the selected date is outside the transit service loaded into the graph, the server returns `outsideServicePeriod`, but the debug client only shows a walking route with no explanation.

## Setup
- Graph build date: 11 Dec 2026, 4:47 PM
- `build-config.json`: `transitServiceStart: -P1D`, `transitServiceEnd: P14D`
- Loaded window: 10 Dec to 25 Dec 2026
- Trip: 45.515 -122.675 to 45.535 -122.675
- Time: 9:00 AM, except where stated
- Screenshots were taken on 12 Dec 2026 (main test table) and 15 to 16 Dec 2026 (rechecks of 23 Oct, 11 Nov and 10 Dec after removing `description`).
- The graph was not rebuilt between tests, so all results use the same window.

## Test table

| # | Date, time | Access / Egress | Before (dev-2.x) | After (this branch) | Before screenshot | After screenshot |
|---|---|---|---|---|---|---|
| 1 | 9 Dec, 9:00 AM | foot / foot | Walking only, no message | Notice shown | 2026-12-09-0900-before.png | 2026-12-09-0900-after.png |
| 2 | 26 Dec, 9:00 AM | foot / foot | Walking only, no message | Notice shown | 2026-12-26-0900-before.png | 2026-12-26-0900-after.png |
| 3 | 10 Dec, 9:00 AM | foot / foot | Bus and walking | Same, no notice | 2026-12-10-0900-before.png | 2026-12-10-0900-after.png |
| 4 | 25 Dec, 9:00 AM | foot / foot | Bus and walking | Same, no notice | 2026-12-25-0900-before.png | 2026-12-25-0900-after.png |
| 5 | 9 Dec, 2:00 AM | none / none | not captured | No notice (`routingErrors: []`) | n/a | 2026-12-09-0200-no-service.png |
| 6 | 26 Dec, 2:00 AM | none / none | not captured | No notice (`routingErrors: []`) | n/a | 2026-12-26-0200-no-service.png |
| 7 | 10 Dec, 2:00 AM | none / none | not captured | No notice (`routingErrors: []`) | n/a | 2026-12-10-0200-no-service.png |
| 8 | 25 Dec, 2:00 AM | none / none | not captured | No notice (`routingErrors: []`) | n/a | 2026-12-25-0200-no-service.png |
| 9 | 23 Oct, 9:00 AM | foot / foot | not captured | Notice shown (before window) | n/a | 2026-10-23-0900-after-notice.png |
| 10 | 11 Nov, 9:00 AM | foot / foot | not captured | Notice shown (before window) | n/a | 2026-11-11-0900-after-notice.png |
| 11 | 10 Dec, 9:00 AM | foot / foot | not captured | Bus options, no notice (first day of window) | n/a | 2026-12-10-0900-after-no-notice.png |

## Server response
- 9 and 26 Dec, 9:00 AM, access and egress foot: `routingErrors` contains `outsideServicePeriod`
  (2026-12-09-0900-response-outsideServicePeriod.png, 2026-12-26-0900-response-outsideServicePeriod.png).
- 10 Dec, 9:00 AM, access and egress foot: `routingErrors` is empty and bus options are returned
  (2026-12-10-0900-response-code-only.png).
- 25 Dec, 9:00 AM, access and egress foot: bus options are returned and the notice is not shown
  (2026-12-25-0900-after.png).
- 9, 10, 25 and 26 Dec, 2:00 AM, access and egress none: `routingErrors` is empty and no notice is shown
  (the four `-0200-no-service.png` files).

Note: the 9 and 26 Dec response screenshots were taken before `description` was removed from the query, so their responses also contain a `description` field. The 23 Oct, 11 Nov and 10 Dec screenshots in the recheck section show the code-only response.

## Automated checks
- `npm test -- --run`: 6 tests passed (4 new)
- `npx tsc --noEmit`: no errors
- `npx eslint src/components/ItineraryList`: no errors

## Screenshots

### Before and after (12 Dec 2026)
![9 Dec before](2026-12-09-0900-before.png)
![9 Dec after](2026-12-09-0900-after.png)
![10 Dec before](2026-12-10-0900-before.png)
![10 Dec after](2026-12-10-0900-after.png)
![25 Dec before](2026-12-25-0900-before.png)
![25 Dec after](2026-12-25-0900-after.png)
![26 Dec before](2026-12-26-0900-before.png)
![26 Dec after](2026-12-26-0900-after.png)

### Transit not requested, access and egress none (12 Dec 2026)
![9 Dec no service](2026-12-09-0200-no-service.png)
![10 Dec no service](2026-12-10-0200-no-service.png)
![25 Dec no service](2026-12-25-0200-no-service.png)
![26 Dec no service](2026-12-26-0200-no-service.png)

### Server responses, before `description` was removed (12 Dec 2026)
![9 Dec response](2026-12-09-0900-response-outsideServicePeriod.png)
![26 Dec response](2026-12-26-0900-response-outsideServicePeriod.png)


### Recheck after removing `description` (15 to 16 Dec 2026)
![23 Oct after](2026-10-23-0900-after-notice.png)
![23 Oct response, code only](2026-10-23-0900-response-code-only.png)
![11 Nov after](2026-11-11-0900-after-notice.png)
![11 Nov response, code only](2026-11-11-0900-response-code-only.png)
![10 Dec after, no notice](2026-12-10-0900-after-no-notice.png)
![10 Dec response, code only](2026-12-10-0900-response-code-only.png)

## Limitation
- The server's description says this error can also mean there is no transit service at the chosen time, so the message says the date "may be" outside the service period.
- With access and egress set to none, the server does not return `outsideServicePeriod`, so no notice is shown. This is intended, because transit was not requested.

## Review changes
- Requested by Shu Heng: remove `description` from the `routingErrors` query (the notice only uses `code`) and recheck 23 Oct and 11 Nov.
- Done: the fragment now requests only `code`. Re-run on 16 Dec 2026: `npx tsc --noEmit` and `npx eslint src/components/ItineraryList` report no errors, and `npm test -- --run` passes 6 of 6 tests.
- Agreed: keep the current graph (built 11 Dec, window 10 to 25 Dec) with no rebuild, so 23 Oct and 11 Nov are expected to show the notice and no bus.

## Recheck after removing `description` (requested in review)
- Graph built 11 Dec 2026, 4:47 PM. Loaded window: 10 to 25 Dec 2026.
- 23 Oct and 11 Nov, 9:00 AM, access and egress foot: both dates are before the loaded window, so the walking route is shown with the notice, and `routingErrors` contains only `outsideServicePeriod`.
- 10 Dec, 9:00 AM, access and egress foot (first day of the window): bus options are returned, no notice is shown, and `routingErrors` is empty.
- Screenshots: 2026-10-23-0900-after-notice.png, 2026-10-23-0900-response-code-only.png, 2026-11-11-0900-after-notice.png, 2026-11-11-0900-response-code-only.png, 2026-12-10-0900-after-no-notice.png, 2026-12-10-0900-response-code-only.png
- The earlier 23 Oct bus result most likely came from a different graph build with a different loaded window. The build date of that graph is still to be confirmed with the teammate who tested it.
