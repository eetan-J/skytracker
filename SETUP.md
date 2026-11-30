# Sky Tracker shop: setup

This is a static site for GitHub Pages. No server is needed. Payments go through Stripe and waitlist sign-ups go through Formspree, so no card details or customer data ever touch this repo.

Everything you change lives in **`config.js`**.

## 1. Turn on GitHub Pages
Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)` → Save.
The site appears at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## 2. Waitlist (done)
Connected to Formspree form `mwlodebo` (`waitlistEndpoint` in `config.js`). The page posts the
form with JavaScript (Formspree's AJAX method), so visitors stay on the page and see a confirmation.
Fields sent: email, suburb, postcode, colour. `_gotcha` is Formspree's spam honeypot.
Submit it once on the live site and confirm the email Formspree sends you.

Sign-ups arrive by email and are listed in the Formspree dashboard, where you can export them as CSV. The free plan covers 50 sign-ups a month.

## 3. Stripe (only when you have units ready to post)
1. Create a Stripe account (stripe.com/au). You can sign up as an individual/sole trader.
2. **Products → Add product**: "Sky Tracker", A$149, one-off.
3. **Payment Links → New**:
   - Collect customers' **shipping addresses**: Australia only.
   - Add a **shipping rate** for tracked post (no delivery-time promise needed).
   - Limit quantity per order if you want (e.g. max 2).
   - Either make one link per colour, or add a custom field "Case colour" (dropdown: Grey, Black, Burgundy, Night, Clay).
   - **After payment → Don't show confirmation page → Redirect** to `https://<your-username>.github.io/<repo-name>/thanks.html`.
4. Paste the link(s) into `stripe` in `config.js`.
5. Set `salesOpen: true` and `unitsLeft` to how many you have. Set `unitsLeft: 0` when you sell out and the page switches back to the waitlist.

Stripe emails each customer a receipt and shows you the order with its address. Turn on email notifications for successful payments.

## Checklist before you set `salesOpen: true`
- Units are built and tested and ready to post. The page doesn't promise a shipping time.
- The returns policy on the page (30-day change of mind, plus Australian Consumer Law guarantees) is one you're happy with.
- `contactEmail` is a real inbox you check.
- Product photos: the current images are **renders**, and the page says so. Swap in real photos once you have them.

## 4. Kickstarter
- `kickstarter.html` is the site's Kickstarter page (planned rewards, how it works). The home page links to it.
- Once your Kickstarter pre-launch page exists, paste its link into `kickstarterUrl` in `config.js`. Until then the buttons send people to the email list.
- On launch day set `kickstarterLive: true` so the buttons say "Back it on Kickstarter".
- If you change prices on Kickstarter, update the tier cards in `kickstarter.html` to match.
- Kickstarter doesn't allow photorealistic renders for hardware, so the campaign itself needs real prototype photos. The renders are fine on this site because they're labelled.
