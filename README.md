# Beryltim Visitor Monitor (starter project)

A small, separate HTML/CSS/JavaScript dashboard for monitoring consenting website activity on Beryltim Consult Ltd. It uses Firebase Authentication and Cloud Firestore for the secure parts.

## What is included

- Private Firebase email/password sign-in.
- Responsive dashboard shell.
- Visitor visit records and a two-minute activity indicator.
- Email contact list for visitors who deliberately submit a subscription form.
- A small tracker module to add to the public website.

## Important limitations

This is a starter implementation, not a fully deployed service. It will not show real data until Firebase is configured and the tracker is installed on the live website. Browser JavaScript cannot safely send bulk email or obtain a visitor's private email address. Email sending and push notifications should be added later through a trusted server-side function/email provider. Visitor location is intentionally not guessed; this starter does not collect precise location or IP addresses.

## 1. Create Firebase project

1. Open https://console.firebase.google.com/ and create a project.
2. Add a Web App and copy its Firebase web configuration.
3. In Authentication > Sign-in method, enable Email/Password.
4. In Authentication > Users, add the administrator account yourself. Do not add public sign-up.
5. Create a Cloud Firestore database.
6. Open Firestore Rules and publish the contents of `firestore.rules`.
7. Paste the web configuration into `js/firebase.js`, `js/tracking.js`, and `js/subscribe.js`.

The Firebase web config is designed to be public in a browser. Never paste a service-account JSON file, private key, or email-provider secret into the website.

## 2. Deploy the dashboard

For the easiest first test, deploy this folder as a separate static site (for example, a second GitHub repository with GitHub Pages enabled, or another static hosting provider). Because the project uses JavaScript modules, test it through a web server/host, not by opening the HTML file directly from your phone's file manager.

Add the dashboard domain to Firebase Authentication > Settings > Authorized domains.

## 3. Add tracking to Beryltim website

After replacing the Firebase placeholders in `js/tracking.js`, add this immediately before `</body>` on each page you want to track:

```html
<script type="module" src="https://YOUR-DASHBOARD-HOST/js/tracking.js"></script>
```

Use the actual public URL where you host this project's `js/tracking.js` file. The tracker is independent of the dashboard page and can be hosted from the same project.

## 4. Add an email opt-in form (optional)

Add a visible form to a page, with a clear explanation of what emails will be used for and a link to your privacy notice:

```html
<form id="beryltim-subscribe">
  <label for="visitor-email">Email address</label>
  <input id="visitor-email" type="email" name="email" required>
  <label><input type="checkbox" required> I agree to receive updates by email.</label>
  <button type="submit">Subscribe</button>
</form>
<script type="module" src="https://YOUR-DASHBOARD-HOST/js/subscribe.js"></script>
```

The checkbox is a front-end consent prompt; ensure the exact wording matches your privacy notice and keep a record of consent as needed.

## 5. Security and testing

- Publish the Firestore rules before installing the public tracker.
- Test admin login and dashboard access in a private/incognito browser.
- Test tracking from a second device.
- Check Firebase usage and billing limits.
- Do not enable public account creation.
- The included rules protect reads of dashboard data, but public write endpoints can still be abused. Before production use, add App Check, rate limiting/abuse controls, data retention limits, and stricter validation.
- Do not collect sensitive personal information. Provide a privacy notice and comply with applicable data-protection requirements.

## Current status

The dashboard UI and starter Firebase wiring are provided. Real-time charts, visitor geolocation, email sending, push notifications, export, and advanced filtering are not yet implemented. They can be added in later stages after the base installation is tested.
