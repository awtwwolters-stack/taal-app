// Keeps an exercise in view above the iPad keyboard. Shared by the app and the iPad test
// (tests/ipad-proef). Both have #screen-session inside .card, with the text sizes following --fit.

// Visible height (above the keyboard) up to which a wide screen gets the two-column layout.
const WIDE_SHORT_MAX_HEIGHT = 560;
// The iPad moves the page a moment after the keyboard slides in: check the fit again then.
const REFIT_DELAYS_MS = [350, 800];
// Text shrinks in these steps, down to this share of its normal size, until the card fits.
const FIT_STEP = 0.05;
const MIN_FIT = 0.6;

// The exercise back at the top and sized to what is visible - now, and again once the keyboard has
// finished sliding in (the iPad scrolls the page to the answer box a moment later).
function keepExerciseInView() {
  const refit = () => {
    if (el('screen-session').classList.contains('hidden')) return;
    window.scrollTo(0, 0);
    fitSessionToScreen();
  };
  refit();
  REFIT_DELAYS_MS.forEach((ms) => setTimeout(refit, ms));
}

// Everything in an exercise (question, hint, answer box) should fit above the iPad keyboard
// without scrolling. Font sizes in the session use --fit; shrink step by step until the card fits.
function fitSessionToScreen() {
  if (el('screen-session').classList.contains('hidden')) return;
  const style = document.body.style;
  const card = document.querySelector('.card');
  const view = window.visualViewport;
  const visibleHeight = view ? view.height : window.innerHeight;
  const visibleWidth = view ? view.width : window.innerWidth;
  // Wide but short (an iPad lying down with the keyboard up): question left, answer right. Decided
  // from what is really visible; the page's own height doesn't change when the keyboard comes up.
  document.body.classList.toggle('wide-short', visibleWidth > visibleHeight && visibleHeight <= WIDE_SHORT_MAX_HEIGHT);
  let fit = 1;
  style.setProperty('--fit', fit);
  while (card.getBoundingClientRect().bottom > visibleHeight && fit > MIN_FIT + 0.001) {
    fit = Math.round((fit - FIT_STEP) * 100) / 100;
    style.setProperty('--fit', fit);
  }
}
