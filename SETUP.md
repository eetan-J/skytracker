# Sky Tracker shop: setup

This is a static site for GitHub Pages. No server is needed. Payments go through Stripe and waitlist sign-ups go through Formspree, so no card details or customer data ever touch this repo.

Everything you change lives in **`config.js`**.

## 1. Turn on GitHub Pages
Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)` → Save.
The site appears at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## 2. Waitlist (free)
1. Sign up at formspree.io and create a form called "Sky Tracker waitlist".
2. Copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`) into `waitlistEndpoint` in `config.js`.
3. Submit the form once on the live site and confirm the email Formspree sends you.

Sign-ups arrive by email and are listed in the Formspree dashboard, where you can export them as CSV. The free plan covers 50 sign-ups a month.

## 3. Stripe (only when you have units ready to post)
1. Create a Stripe account (stripe.com/au). You can sign up as an individual/sole trader.
2. **Products → Add product**: "Sky Tracker", A$149, one-off.
3. **Payment Links → New**:
   - Collect customers' **shipping addresses**: Australia only.
   - Add a **shipping rate**, e.g. A$12 tracked post.
   - Limit quantity per order if you want (e.g. max 2).
   - Either make one link per colour, or add a custom field "Case colour" (dropdown: Sand, Night, Sage, Clay).
   - **After payment → Don't show confirmation page → Redirect** to `https://<your-username>.github.io/<repo-name>/thanks.html`.
4. Paste the link(s) into `stripe` in `config.js`.
5. Set `salesOpen: true` and `unitsLeft` to how many you have. Set `unitsLeft: 0` when you sell out and the page switches back to the waitlist.

Stripe emails each customer a receipt and shows you the order with its address. Turn on email notifications for successful payments.

## Checklist before you set `salesOpen: true`
- Units are built and tested, so you can post within 3 business days, as the page promises.
- The returns policy on the page (30-day change of mind, plus Australian Consumer Law guarantees) is one you're happy with.
- `contactEmail` is a real inbox you check.
- Product photos: the current images are **renders**, and the page says so. Swap in real photos once you have them.
