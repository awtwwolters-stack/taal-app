// Persists progress in the browser (localStorage): the working copy, so the app starts at once
// and works without internet. With cloud sync on (js/cloud.js), every save is also sent to the
// family's cloud copy, and changes from other iPads are merged in (applyRemoteChange).

// ---- The lock on storage names (BACKLOG, "Scheiding") ----
// This app and the Reken App are on the same web address, and a browser gives one address one
// storage, whatever the folder. So every name this app stores anything under is listed here, starts
// with STORAGE_PREFIX, and is only used through storageRead/storageWrite/storageRemove, which
// refuse any other name. Never use localStorage directly anywhere else (tests/check_code.py).
const STORAGE_PREFIX = 'taal-app-';
const STORAGE_NAMES = {
  state: 'taal-app-state-v1', // the children and their sessions
  preCloudBackup: 'taal-app-state-before-cloud', // this iPad's own data from before its first sync
  cloudLinked: 'taal-app-cloud-linked', // js/cloud.js: the account this iPad's data was merged with
  cloudSynced: 'taal-app-cloud-synced', // js/cloud.js: what the cloud has, per document
  cloudBase: 'taal-app-cloud-base', // js/cloud.js: per child, the cloud's version as last seen here
  selftest: 'taal-app-selftest' // js/selftest.js: written and removed again
};
const STORAGE_KEY = STORAGE_NAMES.state;
const PRE_CLOUD_BACKUP_KEY = STORAGE_NAMES.preCloudBackup;

// What is wrong with a storage name, or null.
function storageNameProblem(name) {
  if (typeof name !== 'string' || !name.startsWith(STORAGE_PREFIX)) return `opslagnaam "${name}" begint niet met "${STORAGE_PREFIX}"`;
  return null;
}

function checkStorageName(name) {
  const problem = storageNameProblem(name);
  if (problem) throw new Error(problem);
}

// These throw on a wrong name, and (like localStorage itself) when the browser refuses.
function storageRead(name) {
  checkStorageName(name);
  return localStorage.getItem(name);
}

function storageWrite(name, value) {
  checkStorageName(name);
  localStorage.setItem(name, value);
}

function storageRemove(name) {
  checkStorageName(name);
  localStorage.removeItem(name);
}

function emptySkillState(skill, startTier) {
  return {
    tier: startTier,
    recentResults: [],
    totalAttempts: 0,
    lastPracticed: null,
    calibrationDone: false,
    lastTierChange: null
  };
}

function loadState() {
  let raw;
  try {
    raw = storageRead(STORAGE_KEY);
  } catch (e) {
    raw = null;
  }
  if (!raw) return freshState();
  try {
    return migrateState(JSON.parse(raw));
  } catch (e) {
    return freshState();
  }
}

// One-time data conversions, in order: { name, run(state) }. Each is recorded in state.migrations,
// so it runs once. A new iPad starts with all of them done: its children come from the cloud
// already converted, and converting them again would push levels up a second time (Reken App D20).
// None yet. The Reken App's own conversions are not for this app.
const MIGRATIONS = [];

function freshState(conversions = MIGRATIONS) {
  const migrations = {};
  conversions.forEach(({ name }) => { migrations[name] = true; });
  return { profiles: {}, sessions: [], migrations };
}

function migrateState(state, conversions = MIGRATIONS) {
  state.migrations = state.migrations || {};
  conversions.forEach(({ name, run }) => {
    if (state.migrations[name]) return;
    run(state);
    state.migrations[name] = true;
  });
  return state;
}

// Whether the last save on this page failed (storage full or switched off). The two apps share the
// browser's limited room, so this can happen here because of the other app.
let lastSaveFailed = false;

// Returns whether the state is now stored on this iPad; on a failure the page shows a warning
// (showSaveProblem). `pushOptions.overwrite`: the cloud gets exactly this state instead of a
// combination with what it has (restoring a backup).
function saveState(state, pushOptions = {}) {
  try {
    storageWrite(STORAGE_KEY, JSON.stringify(state));
    lastSaveFailed = false;
  } catch (e) {
    lastSaveFailed = true;
  }
  showSaveProblem();
  // Cloud sync, when set up and signed in: sends only the children and sessions that changed. It
  // also goes on when saving here failed, so the progress isn't lost, but a backup that could not
  // be restored here must not replace the cloud's data.
  if (window.Cloud && !(lastSaveFailed && pushOptions.overwrite)) window.Cloud.push(state, pushOptions);
  return !lastSaveFailed;
}

// The warning in index.html and parent.html.
function showSaveProblem() {
  const warning = document.getElementById('save-warning');
  if (warning) warning.classList.toggle('hidden', !lastSaveFailed);
}

// The stored state, unless the last save failed: then the newest progress is only in the page's
// memory (`current`), and reading the older stored copy would throw it away.
function latestState(current) {
  return current && lastSaveFailed ? current : loadState();
}

// A change from the cloud: { kind: 'profile' | 'session', id, data, base }, data null when removed
// there. A child is combined with this iPad's copy (mergeProfile) when this iPad has changes the
// cloud doesn't have yet; `base` is the cloud version this iPad saw before. The child is updated in
// place, so a session running for them right now keeps working. That running session itself
// (`keep.sessionId`) is newer here and left alone. Returns whether anything changed.
function applyRemoteChange(state, change, keep = {}) {
  if (change.kind === 'profile') {
    const local = state.profiles[change.id];
    if (!change.data) {
      if (!local || change.id === keep.profileId) return false; // not in the middle of practice
      delete state.profiles[change.id];
      return true;
    }
    if (!local) {
      state.profiles[change.id] = copyData(change.data);
      return true;
    }
    const next = sameData(local, change.base) ? change.data : mergeProfile(change.base, local, change.data);
    if (sameData(local, next)) return false;
    replaceProfileInPlace(local, next);
    return true;
  }
  if (change.id === keep.sessionId) return false;
  const index = state.sessions.findIndex((s) => String(s.id) === change.id);
  if (!change.data) {
    if (index >= 0) state.sessions.splice(index, 1);
    return index >= 0;
  }
  if (index >= 0) state.sessions[index] = change.data;
  else {
    state.sessions.push(change.data);
    state.sessions.sort((a, b) => a.id - b.id);
    if (state.sessions.length > MAX_STORED_SESSIONS) state.sessions.splice(0, state.sessions.length - MAX_STORED_SESSIONS);
  }
  return true;
}

// The first sign-in on an iPad: combine what this iPad has with the family's cloud copy. A child
// on both (same name) is combined part by part (mergeProfile without a base: per skill the copy
// with the most exercises, the most stars), under the cloud's id so every iPad agrees; sessions are
// combined. A profile without a name stays on this iPad only.
function mergeForFirstLink(local, cloudProfiles, cloudSessions) {
  const merged = Object.assign({}, local, { profiles: {}, sessions: [] });
  const idByName = {};
  Object.entries(cloudProfiles).forEach(([id, profile]) => {
    merged.profiles[id] = profile;
    if (profile.name) idByName[profile.name.trim().toLowerCase()] = id;
  });
  const newId = {};
  Object.entries(local.profiles).forEach(([id, profile]) => {
    const cloudId = profile.name ? idByName[profile.name.trim().toLowerCase()] : null;
    if (!cloudId) {
      merged.profiles[id] = profile;
      return;
    }
    newId[id] = cloudId;
    merged.profiles[cloudId] = mergeProfile(null, profile, merged.profiles[cloudId]);
  });
  const byId = {};
  cloudSessions.forEach((s) => { byId[s.id] = s; });
  local.sessions.forEach((s) => {
    if (!byId[s.id]) byId[s.id] = Object.assign({}, s, { profileId: newId[s.profileId] || s.profileId });
  });
  merged.sessions = Object.values(byId).sort((a, b) => a.id - b.id).slice(-MAX_STORED_SESSIONS);
  if (newId[local.lastProfileId]) merged.lastProfileId = newId[local.lastProfileId];
  return merged;
}

// ---- Combining two copies of one child (Reken App D20) ----
// A child is one cloud document. An iPad that was signed out or offline has an older copy, and
// sending that copy as it is would undo what was practised elsewhere in the meantime. So two
// copies are combined part by part, from the version both started from (`base`).

// Content as text, the same whatever the order of the keys; keys without a value don't count.
function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map((v) => (v === undefined ? 'null' : stableStringify(v))).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().filter((k) => value[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function sameData(a, b) {
  return stableStringify(a) === stableStringify(b);
}

function copyData(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

// What only one side changed wins; when both changed (or there is no base), the cloud's.
function pickChanged(base, local, remote, hasBase) {
  if (!hasBase) return remote !== undefined ? remote : local;
  if (sameData(local, base)) return remote;
  if (sameData(remote, base)) return local;
  return remote;
}

// A number that only grows (stars earned, exercises made): the base plus what each side
// added since. Without a base, the higher one.
function mergeCount(base, local, remote, hasBase) {
  const l = local || 0;
  const r = remote || 0;
  if (!hasBase) return Math.max(l, r);
  return Math.max(l, r, l + r - (base || 0));
}

// Both sides practised a skill: level, recent answers and dates from the latest practice, and
// every sum counted. Without a base: the copy with the most exercises.
function mergeSkill(base, local, remote, hasBase) {
  if (!local || !remote) return local || remote;
  if (hasBase && sameData(local, base)) return remote;
  if (hasBase && sameData(remote, base)) return local;
  const later = (local.lastPracticed || 0) > (remote.lastPracticed || 0) ? local : remote;
  if (!hasBase) {
    const l = local.totalAttempts || 0;
    const r = remote.totalAttempts || 0;
    return l === r ? later : (l > r ? local : remote);
  }
  const merged = copyData(later);
  merged.totalAttempts = mergeCount(base && base.totalAttempts, local.totalAttempts, remote.totalAttempts, true);
  if (local.introSeen || remote.introSeen) merged.introSeen = true;
  return merged;
}

// The child's own world (step 7; until then no child has one): { items: [{ id, price, tile }],
// figureTiles, storyRead, saveFor }. Bought items are only ever added at the end. What was in the base stays,
// each where the side that moved it put it; what either side bought since is all kept, so an item
// bought on two iPads is there twice (and paid twice). The world's layout must give a second item
// on the same tile a free one.
function mergeWorld(base, local, remote, hasBase) {
  if (!local || !remote) return local || remote;
  if (hasBase && sameData(local, base)) return remote;
  if (hasBase && sameData(remote, base)) return local;
  const b = base || {};
  const baseItems = b.items || [];
  const localItems = local.items || [];
  const remoteItems = remote.items || [];
  const startsWithBase = (items) => baseItems.every((item, i) => items[i] && items[i].id === item.id);
  if (!hasBase || !startsWithBase(localItems) || !startsWithBase(remoteItems)) {
    return localItems.length > remoteItems.length ? local : remote; // no common start: the fullest world
  }
  const items = baseItems.map((item, i) => Object.assign({}, remoteItems[i], {
    tile: pickChanged(item.tile, localItems[i].tile, remoteItems[i].tile, true)
  }));
  items.push(...remoteItems.slice(baseItems.length), ...localItems.slice(baseItems.length));
  return Object.assign({}, remote, {
    items,
    figureTiles: pickChanged(b.figureTiles, local.figureTiles, remote.figureTiles, true),
    storyRead: Math.max(local.storyRead || 0, remote.storyRead || 0),
    saveFor: pickChanged(b.saveFor, local.saveFor, remote.saveFor, true)
  });
}

// Words to practise again (js/review-words.js): { [wordKey]: { at, streak, session, done } }. Per
// word the latest result wins, whichever iPad it came from; a word that left the list on one iPad
// stays gone (`done`) unless it went wrong again later somewhere else. Needs no base: the same on
// every iPad, in any order, and again and again.
const REVIEW_MAX_WORDS = 20; // so a session never consists of mistakes only

function newerReviewEntry(a, b) {
  if (!a || !b) return a || b;
  if (a.at !== b.at) return a.at > b.at ? a : b;
  if (!!a.done !== !!b.done) return a.done ? a : b;
  return stableStringify(a) >= stableStringify(b) ? a : b;
}

// At most REVIEW_MAX_WORDS waiting: the ones waiting longest leave first.
function capReviewWords(words) {
  const waiting = Object.keys(words).filter((key) => !words[key].done)
    .sort((a, b) => words[b].at - words[a].at || (a < b ? -1 : 1));
  waiting.slice(REVIEW_MAX_WORDS).forEach((key) => { delete words[key]; });
  return words;
}

function mergeReviewWords(local, remote) {
  if (!local || !remote) return local || remote;
  const merged = {};
  new Set([...Object.keys(local), ...Object.keys(remote)]).forEach((key) => {
    merged[key] = copyData(newerReviewEntry(local[key], remote[key]));
  });
  return capReviewWords(merged);
}

// Combines this iPad's copy of a child (`local`) with the cloud's (`remote`), keeping what each did
// since `base`. Without a base (an iPad's first link), the safest choice is made per part.
// Combining a copy with itself gives that copy, so it is safe to repeat.
function mergeProfile(base, local, remote) {
  if (!local || !remote) return copyData(local || remote);
  // A restored backup (js/parent.js) replaces what was there: the copy with the latest restore
  // wins whole, also over progress the other copy made before it knew of the restore.
  const localRestore = local.restoredAt || 0;
  const remoteRestore = remote.restoredAt || 0;
  if (localRestore !== remoteRestore) return copyData(localRestore > remoteRestore ? local : remote);
  const hasBase = !!base;
  if (sameData(local, remote) || (hasBase && sameData(local, base))) return copyData(remote);
  if (hasBase && sameData(remote, base)) return copyData(local);
  const b = base || {};
  const merged = {};
  new Set([...Object.keys(local), ...Object.keys(remote)]).forEach((key) => {
    const l = local[key];
    const r = remote[key];
    let value;
    if (key === 'stars') value = mergeCount(b.stars, l, r, hasBase);
    else if (key === 'skills') {
      value = {};
      const bs = b.skills || {};
      new Set([...Object.keys(l || {}), ...Object.keys(r || {})]).forEach((id) => {
        value[id] = mergeSkill(bs[id], (l || {})[id], (r || {})[id], hasBase);
      });
    } else if (key === 'practiceDays') value = [...new Set([...(l || []), ...(r || [])])].sort();
    else if (key === 'world') value = mergeWorld(b.world, l, r, hasBase);
    else if (key === 'reviewWords') value = mergeReviewWords(l, r);
    else value = pickChanged(b[key], l, r, hasBase);
    if (value !== undefined) merged[key] = copyData(value);
  });
  return merged;
}

// Puts `source` into the stored child without replacing the skill objects a running session uses.
function replaceProfileInPlace(target, source) {
  const fresh = copyData(source);
  Object.keys(target).forEach((key) => { if (!(key in fresh)) delete target[key]; });
  Object.keys(fresh).forEach((key) => {
    if (key !== 'skills' || !target.skills) {
      target[key] = fresh[key];
      return;
    }
    Object.keys(target.skills).forEach((id) => { if (!(id in fresh.skills)) delete target.skills[id]; });
    Object.entries(fresh.skills).forEach(([id, skill]) => {
      const kept = target.skills[id];
      if (!kept) {
        target.skills[id] = skill;
        return;
      }
      Object.keys(kept).forEach((k) => { if (!(k in skill)) delete kept[k]; });
      Object.assign(kept, skill);
    });
  });
}

// Before the first merge, this iPad's own data is kept aside (downloadable in the parent view).
function keepPreCloudBackup(state) {
  try {
    if (!storageRead(PRE_CLOUD_BACKUP_KEY)) storageWrite(PRE_CLOUD_BACKUP_KEY, backupFileContents(state));
  } catch (e) {
    // No room or no storage: the merge keeps the most-practised version anyway.
  }
}

function getSkillState(state, profileId, skill, startTier) {
  if (!state.profiles[profileId]) {
    state.profiles[profileId] = { skills: {} };
  }
  if (!state.profiles[profileId].skills[skill.id]) {
    state.profiles[profileId].skills[skill.id] = emptySkillState(skill, startTier);
  }
  return state.profiles[profileId].skills[skill.id];
}

// Fewer than the Reken App's 300, because both apps share the browser's ~5 MB. At ~5 KB each, 100
// sessions are about 2 months for the whole family.
const MAX_STORED_SESSIONS = 100;

// Created when a session starts and saved after every exercise, so a session the child
// stops halfway still leaves a record (completed stays false).
function startSessionRecord(state, profileId, selection) {
  const record = {
    id: Date.now(),
    profileId,
    startedAt: new Date().toISOString(),
    completed: false,
    activeSeconds: 0,
    skills: selection,
    exercises: []
  };
  state.sessions.push(record);
  if (state.sessions.length > MAX_STORED_SESSIONS) {
    state.sessions.splice(0, state.sessions.length - MAX_STORED_SESSIONS);
  }
  return record;
}

const BACKUP_FORMAT = 'taal-app-backup';

function backupFileContents(state) {
  return JSON.stringify({ format: BACKUP_FORMAT, exportedAt: new Date().toISOString(), state }, null, 1);
}

// Returns the state inside a backup file, or throws if it isn't this app's: a Reken App backup is
// refused too (and the Reken App refuses this app's).
function parseBackupFile(text) {
  const data = JSON.parse(text);
  const state = data && data.format === BACKUP_FORMAT ? data.state : null;
  if (!state || !state.profiles || typeof state.profiles !== 'object' || !Array.isArray(state.sessions)) {
    throw new Error('not a Taal App backup');
  }
  return state;
}
