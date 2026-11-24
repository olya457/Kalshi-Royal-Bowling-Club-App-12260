# Royal Bowling Club

React Native + TypeScript mobile app with React Navigation. All imagery is bundled from `src/assets`.

## Run

Use Node 22.11 or newer.

```sh
npm install
cd ios && pod install && cd ..
npm run ios
```

For Android, start an emulator and run `npm run android`. Start Metro separately with `npm start` if needed.

## Features

- Four-second WebView loading animation and three onboarding pages.
- Seven lane types, date and time validation, 60/90/120-minute sessions, player limits, local overlap detection, booking QR codes and cancellation history.
- Twenty food items, category and text search, customization, quantities, persistent cart, order QR codes and cancellation history.
- Twenty self-reported challenges, one-time XP awards, levels and achievements.
- Indoor map with category filters, selectable locations, panning, zoom and reset.
- Eight supplied tournaments, detail pages and personal notes. Participant and result lists start empty.
- English-language learning resources from USBC and National Bowling Academy, with search, media filters, bookmarks and explored status.
- Window-size-driven grids, compact layouts, landscape onboarding and support for resizing while navigating. iOS uses the UIScene lifecycle for current SDK compatibility.
- Screen transitions, bowling motion and button feedback that respect Reduce Motion.
- AsyncStorage persistence for user-created records, onboarding, cart, challenge progress and tournament notes.

## Structure

- `src/components`: shared buttons, fields and page layout.
- `src/navigation`: typed stack routes and six responsive tabs, with a sidebar on wide windows.
- `src/screens`: feature screens and onboarding.
- `src/data`: supplied catalogs and local image mappings.
- `src/store`: persistent application state and serialized writes.
- `src/utils`: booking validation.
- `src/theme.ts`: shared colors and styles.

## Verification

```sh
npx tsc --noEmit
npm run lint
npm test -- --runInBand
```

Bookings and orders are local records. There is no remote availability, restaurant submission, payment, club registration or live scoring integration. QR codes identify locally saved records and do not constitute server-issued tickets. Challenge completion is entered by the user. Connecting a club backend is required for synchronized real-world fulfillment.

Learning links: https://bowl.com/fundamentals, https://bowl.com/welcome/coaching-tips, https://bowl.com/the-approach, https://bowl.com/keeping-score, https://bowl.com/bowling-etiquette and the National Bowling Academy ball-fit video. Publisher references checked on November 24, 2026.
