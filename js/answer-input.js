// The answer box for typed words. Shared by the app and the iPad test (tests/ipad-proef).

// Asks the iPad not to suggest, correct or complete words. That is no guarantee: step 3 tests it on
// real iPads, and otherwise the letter keyboard or tiles (js/letter-input.js) take its place.
// `writingsuggestions` turns off suggestions inside the box from iOS 18; older iPads ignore it.
function createAnswerInput() {
  const input = Object.assign(document.createElement('input'), {
    type: 'text', autocomplete: 'off', spellcheck: false, className: 'answer-input-field'
  });
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('autocapitalize', 'none');
  input.setAttribute('writingsuggestions', 'false');
  return input;
}

// Pressing this button doesn't take the focus from the answer box (that closes the iPad keyboard).
function keepFocusOnTap(button) {
  button.addEventListener('mousedown', (e) => e.preventDefault());
}
