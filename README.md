# Birthday Magic

A mobile-first Next.js birthday planner starter with local birthday storage, countdowns, personalized English/Urdu/Roman Urdu wishes, surprise screen, WhatsApp sharing, and Capacitor Android local-notification integration.

## Requirements

- Node.js 20.9+
- npm
- Android Studio + Android SDK (for APK)
- Supabase project (optional for the current local-first demo; schema included)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The starter stores birthdays in browser localStorage. It does not yet sync accounts across devices.

## Android build

1. Install Android Studio and configure Android SDK.
2. Build a static web export only after you choose a deployment/auth strategy compatible with static hosting. Next.js server routes and server-side push scheduling require a hosted server.
3. For a static local WebView build, set `output: "export"` in `next.config.ts`, then run:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

4. Build > Generate Signed Bundle / APK in Android Studio.

If the Android folder already exists, do not run `cap add android` again; use `npx cap sync android`.

## Notification notes

- Native scheduled alarms are integrated through `@capacitor/local-notifications`.
- Add a short audio file named `birthday.wav` to the native Android raw resources according to Capacitor's notification sound requirements, or remove the `sound` setting.
- Android 13+ requires runtime notification permission. Android exact-alarm behavior varies by OS version and device settings.
- Browser notifications cannot guarantee delivery while a browser/PWA is closed. Use native local notifications for device-local reminders.
- FCM push notifications require Firebase project setup, native Firebase configuration, token registration, and a trusted server/Cloud Function. Never put Firebase Admin credentials in the client.
- Scheduled notifications in this starter are scheduled when a birthday is saved. For recurring annual reminders, implement a background rescheduler on app launch/resume and after each year; operating systems impose limits on pending local notifications.

## Supabase setup

1. Create a Supabase project.
2. Copy Project URL and anon key into `.env.local`.
3. Run `supabase/schema.sql` in Supabase SQL Editor.
4. Implement Supabase Auth and replace localStorage repository methods with authenticated Supabase queries before production deployment.

## Current starter scope

Implemented: responsive dashboard, create/list/search/filter birthdays, local persistence, countdown, language/style-aware wish generation, surprise overlay, WhatsApp share link, delete, Capacitor notification permission and local scheduling hooks.

Production work still required: Supabase authentication/data synchronization, photo storage, server-side FCM scheduler, robust annual rescheduling, notification tap deep-link routing, card editor/export, sound asset, automated tests, privacy policy, and release signing. No service credentials are included.


## Website APK download button

A **Download App** button is displayed in the website header and hero area. It links directly to:

`/downloads/Birthday-Magic.apk`

To make the download work publicly:

1. Build and sign the Android release APK in Android Studio.
2. Copy the release APK into `public/downloads/`.
3. Name the file exactly `Birthday-Magic.apk`.
4. Deploy the updated website. Visitors can then tap **Download App** on their phone to download the APK.
5. Android users may need to allow installation from their browser or file manager. The APK must be signed and compatible with the target Android devices.

You can instead set `NEXT_PUBLIC_ANDROID_APK_URL` in `.env.local` to a public HTTPS URL where your APK is hosted. Rebuild/redeploy the site after changing this variable.

The download button is a direct APK link; it does not create an APK automatically. The release APK must first be built and hosted.
