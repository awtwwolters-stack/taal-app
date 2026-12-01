// Fake Firebase for the separation test: nothing leaves the browser. Every project has its own data and its
// own sign-in, kept in the test page's memory (window.top.fakeCloud) and not in localStorage.
export function projectOf(name) {
  const cloud = window.top.fakeCloud;
  if (!cloud[name]) cloud[name] = { docs: {}, user: null, authListeners: [], docListeners: [] };
  return cloud[name];
}

// A listener of a page that has been closed since is skipped.
export function alive(listener) {
  return !listener.page.closed;
}

export function initializeApp(config, name = '[DEFAULT]') {
  return { name, project: config.projectId };
}
