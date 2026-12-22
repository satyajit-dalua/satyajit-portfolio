/**
 * Minimal reactive UI state store synchronizing Skills and Projects cleanly.
 */

const state = {
  activeCategory: 'All',
  selectedSkill: null,
  activeProjectId: null,
};

const listeners = new Set();

export function getState() {
  return { ...state };
}

export function setState(patch) {
  Object.assign(state, patch);
  const snapshot = getState();
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
