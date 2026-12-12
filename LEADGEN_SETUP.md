# Lead tracking and the Resend contact form

This branch connects the site to the AcerSites lead gen app. It is safe to merge on its own:
until `NEXT_PUBLIC_LEADGEN_URL` is set where the site is built, the site behaves exactly as today
(416-738-8654 everywhere and the contact form sends through Formspree).

## What changes once it's switched on

- **Phone number:** the contact page shows the tracking number that matches how the visitor found the site
  (Google Business Profile, search, social and referrals). The built page still contains 416-738-8654,
  so Google and visitors without JavaScript see the main number. All tracking numbers ring 416-738-8654.
- **Contact form:** enquiries go to the lead gen app, which saves them for the dashboard and emails them to
  info@buildwithdream.com through Resend. Replying to that email replies to the visitor. If the app can't be
  reached, the form sends through Formspree as before, so no enquiry is lost.
- **Spam:** a hidden field and a minimum fill time filter out most bots.

## To switch it on

1. The lead gen app is deployed with Resend set up and Dream Build's tracking numbers bought.
2. Set `NEXT_PUBLIC_LEADGEN_URL` to the app's address (for example `https://leads.acersites.ca`) in the
   hosting settings, then rebuild and deploy the site.
3. On Google Business Profile, set the website link to
   `https://buildwithdream.com/?utm_source=gbp&utm_medium=organic`, make the profile's tracking number the
   primary number and keep 416-738-8654 as an additional number.
4. Send a test enquiry and make a test call from a cell phone.

To switch it off again, clear `NEXT_PUBLIC_LEADGEN_URL` and rebuild.
