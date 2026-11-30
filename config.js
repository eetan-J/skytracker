// ============================================================
//  Sky Tracker shop settings: the only file you need to edit.
// ============================================================
window.SKY = {
  // false = waitlist only (no payments). Set to true once you have
  // finished units on the shelf and are ready to post within a few days.
  salesOpen: false,

  price: "A$149",
  shipping: "tracked post, Australia only",
  unitsLeft: 20,            // shown next to the buy button; set to 0 to show "sold out"

  // Stripe Payment Links (Stripe Dashboard > Payment Links > New).
  // One link per colour, or put the same link in all four and add a
  // "Case colour" dropdown (Grey, Black, Burgundy, Night, Clay) to the link in Stripe.
  stripe: {
    grey:     "https://buy.stripe.com/REPLACE_ME",
    black:    "https://buy.stripe.com/REPLACE_ME",
    burgundy: "https://buy.stripe.com/REPLACE_ME",
    night:    "https://buy.stripe.com/REPLACE_ME",
    clay:     "https://buy.stripe.com/REPLACE_ME"
  },

  // Waitlist form endpoint (Formspree: formspree.io > New form > copy the
  // endpoint, it looks like https://formspree.io/f/abcdwxyz).
  waitlistEndpoint: "https://formspree.io/f/mwlodebo",

  // Kickstarter: paste your pre-launch page link here (it works for "Notify me"
  // before launch and becomes the campaign page on launch day). Set
  // kickstarterLive to true on launch day so the buttons say "Back it".
  kickstarterUrl: "https://www.kickstarter.com/REPLACE_ME",
  kickstarterLive: false,

  contactEmail: "hello@example.com"
};
