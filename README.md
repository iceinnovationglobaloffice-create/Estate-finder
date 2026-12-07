# Estate Finder

A static property listing website with an Android wrapper (Capacitor). Visitors can browse listings without creating accounts. There is no database and no visitor registration.

## Add and publish properties

1. Open `admin-tool/admin.html` in a browser on the device you use to manage listings. Keep this admin file private; do not publish it to the public website.
2. Add the building details and up to four photos.
3. Download `listings.json` from the admin page.
4. In your GitHub repository, replace `www/listings.json` with the downloaded file.
5. Commit the change and let your website deployment run. Visitors will see the new listings after the site updates.
6. Keep a copy of the latest `listings.json`. On another device/browser, use **Import existing listings.json** to continue managing the same listings.

The admin tool stores its working copy in that browser's local storage. The downloaded JSON file is the portable master copy. Images are embedded in that file, so large photos can make it heavy; resize photos before uploading and use a few clear images per property.

## Important limitations

- This version uses static files, not a database.
- Visitors cannot upload listings.
- Admin changes do not appear publicly until you replace `www/listings.json` in GitHub and redeploy.
- The admin page is a private management tool, not a secure multi-user login system. Do not publish `admin.html` or `admin.js` to the public site. Use it locally on your own device.
- Replace the sample contact number in the contact-us link in `www/index.html` with your real business WhatsApp number before publishing.
- Verify property ownership and availability before publishing any listing.

## Android build

The project includes Capacitor and a GitHub Actions workflow to build a debug APK. Push the project to a GitHub repository, then run the **Build Android APK** workflow under Actions. Download the APK from the workflow artifact.

A debug APK is for testing. A signed release build is required for Play Store distribution.
