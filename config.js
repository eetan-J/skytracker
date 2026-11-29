// ============================================================
//  Sky Tracker shop settings: the only file you need to edit.
// ============================================================
window.SKY = {
  // false = waitlist only (no payments). Set to true once you have
  // finished units on the shelf and are ready to post within a few days.
  salesOpen: false,

  price: "A$149",
  shipping: "A$12 tracked post, Australia only",
  unitsLeft: 20,            // shown next to the buy button; set to 0 to show "sold out"

  // Stripe Payment Links (Stripe Dashboard > Payment Links > New).
  // One link per colour, or put the same link in all four and add a
  // "Case colour" dropdown to the link in Stripe.
  stripe: {
    sand:  "https://buy.stripe.com/REPLACE_ME",
    night: "https://buy.stripe.com/REPLACE_ME",
    sage:  "https://buy.stripe.com/REPLACE_ME",
    clay:  "https://buy.stripe.com/REPLACE_ME"
  },

  // Waitlist form endpoint (Formspree: formspree.io > New form > copy the
  // endpoint, it looks like https://formspree.io/f/abcdwxyz).
  waitlistEndpoint: "https://formspree.io/f/REPLACE_ME",

  contactEmail: "hello@example.com"
};
