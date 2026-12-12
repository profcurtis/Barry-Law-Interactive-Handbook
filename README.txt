Barry Law Interactive Student Handbook: installable web app
============================================================

What this is
  A web app students can install on a phone, tablet or laptop. Once opened
  once, it works with no internet connection.

How to put it online
  Upload everything in this folder (index.html, manifest.webmanifest, sw.js,
  announcements.json and the icons and push folders) to any web address that uses https, keeping the
  folder layout as it is. For example, a page on the law school website,
  GitHub Pages or Netlify. Nothing needs to be set up on the server.

How students install it
  iPhone/iPad (Safari): open the link, tap Share, then "Add to Home Screen".
  Android (Chrome): open the link and tap "Install" on the bar at the bottom
    of the page (or use the menu, then "Install app").
  Windows/Mac (Chrome or Edge): click the install icon in the address bar,
    or the "Install" button at the bottom of the page.

Updating it later
  1. Replace index.html with the new version.
  2. Open sw.js and change VERSION (for example to handbook-2026-27-v2).
  Installed copies pick up the change the next time a student opens the app
  while online.

Announcements (the banner at the top of the app)
  The app reads announcements.json each time it opens. To post an alert,
  edit that file and add an entry inside the "announcements" list. See
  ALERTS-GUIDE.txt for step-by-step instructions. You don't need to change
  sw.js or index.html for this.

Push notifications (optional, uses a free OneSignal account)
  Turned off until "pushAppId" in announcements.json is filled in. The file
  push/onesignal/OneSignalSDKWorker.js must stay at that exact address.
  See ALERTS-GUIDE.txt.
