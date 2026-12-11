# Show Progress 3: out-of-service-period notice

## Issue
When the selected date is outside the transit service loaded into the graph, the server returns `outsideServicePeriod`, but the debug client only shows a walking route with no explanation.

## Setup
- Graph build date: 12/11/2026 4:47:24 PM
- `build-config.json`: `transitServiceStart: -P1D`, `transitServiceEnd: P14D`
- Loaded window: 10 Dec to 25 Dec 2026
- Trip: 45.515, -122.675 to 45.535, -122.675
- Time: 9:00 AM, except where stated

## Test table

| # | Date, time | Access / Egress | Before (dev-2.x) | After (this branch) | Before screenshot | After screenshot |
|---|---|---|---|---|---|---|
| 1 | 9 Dec, 9:00 AM | foot / foot | Walking only, no message | Notice shown | 2026-12-09-0900-before.png | 2026-12-09-0900-after.png |
| 2 | 26 Dec, 9:00 AM | foot / foot | Walking only, no message | Notice shown | 2026-12-26-0900-before.png | 2026-12-26-0900-after.png |
| 3 | 10 Dec, 9:00 AM | foot / foot | Bus and walking | Same, no notice | 2026-12-10-0900-before.png | 2026-12-10-0900-after.png |
| 4 | 25 Dec, 9:00 AM | foot / foot | Bus and walking | Same, no notice | 2026-12-25-0900-before.png | 2026-12-25-0900-after.png |
| 5 | 9 Dec, 2:00 AM | none / none | Walking only | No notice (`routingErrors: []`) | n/a | 2026-12-09-0200-no-service.png |
| 6 | 26 Dec, 2:00 AM | none / none | Walking only | No notice (`routingErrors: []`) | n/a | 2026-12-26-0200-no-service.png |
| 7 | 10 Dec, 2:00 AM | none / none | Walking only | No notice (`routingErrors: []`) | n/a | 2026-12-10-0200-no-service.png |
| 8 | 25 Dec, 2:00 AM | none / none | Walking only | No notice (`routingErrors: []`) | n/a | 2026-12-15-0200-no-service.png |

## Server response
On 9 and 26 Dec `routingErrors` contains `outsideServicePeriod`. On 10 and 25 Dec it is empty.

## Automated checks
- `npm test -- --run`: 6 tests passed (4 new)
- `npx tsc --noEmit`: no errors
- `npx eslint src/components/ItineraryList`: no errors

## Screenshots
![9 Dec before](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-09-0900-before.png)
![9 Dec after](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-09-0900-after.png)
![9 Dec no service](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-09-12-0200-no-service.png)
![10 Dec before](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-10-0900-before.png)
![10 Dec after](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-10-0900-after.png)
![10 Dec no service](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-10-12-0200-no-service.png)
![25 Dec before](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-25-0900-before.png)
![25 Dec after](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-25-0900-after.png)
![25 Dec no service](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-25-12-0200-no-service.png)
![26 Dec before](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-26-0900-before.png)
![26 Dec after](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-12-26-0900-after.png)
![26 Dec no service](https://github.com/shuheng0330/OpenTripPlanner/blob/abc193eecc21ca57dc6017a60bc06d087a4f9a4d/docs/progress3/2026-26-12-0200-no-service.png)


## Limitation
The server's description says this error can also mean there is no transit service at the chosen time, so the message says the date "may be" outside the service period.