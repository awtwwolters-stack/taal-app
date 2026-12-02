// Reading aloud with the device's own Dutch voice. Shared by the app and the iPad test
// (tests/ipad-proef), so what is tested on the iPads is what the children get.
//
// iPads only start speaking after a tap, so everything to be said is queued at once, inside the
// tap. A page can't know whether the volume is off: an exercise with sound always needs a way out
// for a child who hears nothing.

// Tested on both iPads (2026-12-02): 0.9 was too fast for a dictation, so the old slow speed is now
// the normal one. The 🐢 button is slower still: the old iPad articulates less clearly.
const SPEECH_RATE = 0.7;
const SLOW_SPEECH_RATE = 0.55;
// Not started after this long: probably no sound. Only a reason to offer help, never a mistake:
// not every iPad reports the start reliably.
const SPEECH_START_MS = 4000;
// iPads can list their voices a moment later, and iOS 15 doesn't say when: look again this often.
const VOICE_CHECKS = 12;
const VOICE_CHECK_MS = 250;

// The browser's speech; the self-check puts a made-up one here for a moment.
let speechEngine = 'speechSynthesis' in window ? window.speechSynthesis : null;
// What is being said now. Keeping the utterances also keeps Safari from dropping their events.
let speechRun = null;

// A voice from the Netherlands first: many devices list a Flemish one (nl-BE) before it. Of those,
// a better version (downloaded in Settings) before the small one that came with the iPad.
function dutchVoice() {
  if (!speechEngine) return null;
  const voices = speechEngine.getVoices();
  const fromNetherlands = voices.filter(isFromNetherlands);
  return fromNetherlands.find(isBetterVoice) || fromNetherlands.find((v) => !isCompactVoice(v)) || fromNetherlands[0]
    || voices.find((v) => voiceLanguage(v).startsWith('nl')) || null;
}

// Apple names its voices like com.apple.voice.compact.nl-NL.Xander or com.apple.ttsbundle.Xander-premium.
function voiceId(voice) {
  return `${voice.voiceURI || ''} ${voice.name || ''}`.toLowerCase();
}

function isCompactVoice(voice) {
  return voiceId(voice).includes('compact');
}

function isBetterVoice(voice) {
  return /premium|enhanced|verbeterd/.test(voiceId(voice));
}

// For the parent: which version of the voice this iPad uses.
function voiceQuality(voice) {
  if (isBetterVoice(voice)) return 'verbeterde versie';
  return isCompactVoice(voice) ? 'eenvoudige versie' : 'versie onbekend';
}

function voiceLanguage(voice) {
  return voice.lang.replace('_', '-').toLowerCase();
}

function isFromNetherlands(voice) {
  return voiceLanguage(voice) === 'nl-nl';
}

// Good enough for the extra 🔊 button: an empty list is worth a try with lang nl-NL. Not enough
// for a dictation: that needs a voice that is really there (whenVoicesKnown, dutchVoice).
function canSpeakDutch() {
  if (!speechEngine) return false;
  return speechEngine.getVoices().length === 0 || !!dutchVoice();
}

// Calls back once: as soon as there is a voice from the Netherlands, or after a few seconds with the
// best there is then (a Flemish one, or null).
function whenVoicesKnown(callback, checksLeft = VOICE_CHECKS) {
  const voice = dutchVoice();
  if ((voice && isFromNetherlands(voice)) || !speechEngine || checksLeft <= 0) callback(voice);
  else setTimeout(() => whenVoicesKnown(callback, checksLeft - 1), VOICE_CHECK_MS);
}

// Says the parts one after the other, e.g. a word, its sentence and the word again. Call it
// straight from a tap. `onDone`: everything was said. `onProblem(why, started)`: an error, or
// nothing started; `started`: whether anything was heard. Both stay silent once something else is said or the speech is stopped.
function speakParts(parts, { rate = SPEECH_RATE, onDone = null, onProblem = null } = {}) {
  stopSpeaking();
  if (!speechEngine) {
    if (onProblem) onProblem('fout: voorlezen bestaat niet op dit apparaat', false);
    return;
  }
  const voice = dutchVoice();
  const run = { utterances: [], timer: null, problem: false, started: false };
  const report = (callback, ...details) => {
    if (speechRun !== run) return;
    clearTimeout(run.timer);
    if (callback) callback(...details);
  };
  const problem = (why) => { // once, also when every part fails
    if (!run.problem) report(onProblem, why, run.started);
    run.problem = true;
  };
  run.utterances = parts.map((text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nl-NL';
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    utterance.onstart = () => {
      run.started = true;
      clearTimeout(run.timer);
    };
    utterance.onerror = (e) => problem(`fout: ${e.error || 'onbekend'}`);
    return utterance;
  });
  run.utterances[run.utterances.length - 1].onend = () => report(onDone);
  speechRun = run;
  run.timer = setTimeout(() => problem('het geluid startte niet'), SPEECH_START_MS);
  run.utterances.forEach((utterance) => speechEngine.speak(utterance));
}

function speakText(text) {
  speakParts([text]);
}

function stopSpeaking() {
  if (speechRun) clearTimeout(speechRun.timer);
  speechRun = null;
  if (speechEngine) speechEngine.cancel();
}

// Never talks on when the child goes to another app or page, or locks the iPad.
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
window.addEventListener('pagehide', stopSpeaking);
