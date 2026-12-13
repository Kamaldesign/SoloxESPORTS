# SoloxESPORTS — Android starter app

A black + purple glass-style Expo / React Native prototype for Free Fire MAX community tournaments.

## Included
- Home dashboard
- BR and CS tournament listings and filters
- Free demo registration flow
- Player profile and team name
- Sample leaderboard
- Local demo admin dashboard to add tournaments

## Run it
1. Install Node.js (LTS) on your computer.
2. Install dependencies: `npm install`
3. Start Expo: `npx expo start`
4. Install **Expo Go** on your Android phone and scan the QR code.

## Build an installable Android APK
For a development/preview build, install EAS CLI and configure the project:
`npm install -g eas-cli`
`eas login`
`eas build:configure`
`eas build --platform android --profile preview`

Add an `eas.json` with a preview profile using `android.buildType: "apk"` if you want a directly installable APK.

## Important prototype limitations
This is a frontend prototype. Tournament registrations, profile edits, leaderboard data and admin-created events are stored only in app memory and reset when the app restarts. There is no account authentication, cloud database, room ID/password delivery, payment processing, anti-cheat verification or production admin security.

The app intentionally uses free community-event registration only. It does not collect entry fees, wagers or cash stakes. Before adding paid entry or cash-prize functionality in India, obtain qualified legal advice and verify the current gaming, esports, consumer-protection, tax and platform requirements. Do not advertise guaranteed winnings.
