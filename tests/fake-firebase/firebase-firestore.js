import { projectOf, alive } from './firebase-app.js';

const copy = (data) => JSON.parse(JSON.stringify(data));

export function persistentMultipleTabManager() { return {}; }
export function persistentLocalCache() { return {}; }
export function initializeFirestore(app) { return { project: app.project }; }

export function collection(db, ...path) {
  return { project: db.project, path: path.join('/') };
}

export function doc(parent, ...path) {
  return { project: parent.project, path: (parent.path ? [parent.path] : []).concat(path).join('/') };
}

function snapshotOf(path, data) {
  return {
    id: path.split('/').pop(),
    exists: () => data !== undefined,
    data: () => copy(data),
    metadata: { hasPendingWrites: false }
  };
}

function docsIn(ref) {
  return Object.entries(projectOf(ref.project).docs)
    .filter(([path]) => path.slice(0, path.lastIndexOf('/')) === ref.path)
    .map(([path, data]) => snapshotOf(path, data));
}

// Writes [{ ref, data }] (data undefined = removed) and tells every open page of that project.
function commit(writes) {
  writes.forEach(({ ref, data }) => {
    const project = projectOf(ref.project);
    const existed = ref.path in project.docs;
    const old = project.docs[ref.path];
    if (data === undefined) delete project.docs[ref.path];
    else project.docs[ref.path] = copy(data);
    const type = data === undefined ? 'removed' : existed ? 'modified' : 'added';
    const changed = snapshotOf(ref.path, data === undefined ? old : copy(data));
    project.docListeners.filter((l) => alive(l) && l.ref.path === ref.path.slice(0, ref.path.lastIndexOf('/')))
      .forEach((listener) => setTimeout(() => { if (alive(listener) && !listener.stopped) listener.send([{ type, doc: changed }]); }, 0));
  });
}

export function onSnapshot(ref, options, next) {
  const send = (changes) => next({ docs: docsIn(ref), docChanges: () => changes, metadata: { fromCache: false } });
  const listener = { page: window, ref, send, stopped: false };
  projectOf(ref.project).docListeners.push(listener);
  setTimeout(() => { if (!listener.stopped) send(docsIn(ref).map((d) => ({ type: 'added', doc: d }))); }, 0);
  return () => { listener.stopped = true; };
}

export async function getDocsFromServer(ref) {
  return docsIn(ref);
}

// Only used to check that another family's data is closed: it is.
export async function getDocFromServer() {
  throw Object.assign(new Error('closed'), { code: 'permission-denied' });
}

export async function runTransaction(db, update) {
  const writes = [];
  const result = await update({
    get: async (ref) => snapshotOf(ref.path, projectOf(ref.project).docs[ref.path]),
    set: (ref, data) => writes.push({ ref, data })
  });
  commit(writes);
  return result;
}

export function writeBatch() {
  const writes = [];
  return {
    set: (ref, data) => writes.push({ ref, data }),
    delete: (ref) => writes.push({ ref, data: undefined }),
    commit: async () => commit(writes)
  };
}
