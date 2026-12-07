# Estate Finder

A mobile-friendly estate listing starter built with HTML, CSS and vanilla JavaScript, wrapped for Android using Capacitor.

## Included features
- Browse sample available properties
- Search by location, keyword, property type and maximum annual rent
- Call property owners using the phone dialler
- Contact owners using WhatsApp
- Add a property listing with owner contact details
- Responsive layout for mobile and desktop
- GitHub Actions workflow to build a debug Android APK

## Run locally
1. Install Node.js 20 or newer.
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm start` and open the local URL shown.

## Build the Android APK on GitHub
1. Create a new GitHub repository named `estate-finder`.
2. Upload all files and folders from this project to the repository (keep the `.github/workflows` folder).
3. Commit the files to the `main` branch.
4. Open the repository's **Actions** tab.
5. Select **Build Android APK** and press **Run workflow** (or let it run after a push).
6. Open the completed workflow run and download the `estate-finder-debug-apk` artifact.
7. Extract the downloaded ZIP. It contains `app-debug.apk`.

This is a debug APK for testing. A Play Store release requires a signed release build and app-store preparation.

## Important: demo data and production launch
The included sample properties are illustrative, not real offers. Replace the sample owner phone numbers before showing the app to tenants.

New listings are saved in the browser's local storage on the same device. They are **not shared** with other users and may be lost if app data is cleared. Before public launch, connect a secure shared backend (for example Firebase or Supabase), add owner sign-in, image uploads, moderation/reporting, and server-side validation. Do not accept deposits or rent payments through this demo.

## Main files
- `www/index.html` — page structure
- `www/style.css` — app design and responsive layout
- `www/app.js` — search, listing form, local storage and contact links
- `capacitor.config.json` — Android app identity and web directory
- `.github/workflows/build-android.yml` — GitHub Actions APK build
