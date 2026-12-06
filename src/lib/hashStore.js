// Tiny external store for location.hash so project modals can be shared/deep-linked
// (/projects#apollo-chennai) without syncing state in effects.
const EVENT = "af-hash";

export const subscribeHash = (cb) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(EVENT, cb);
  };
};
export const getHash = () => window.location.hash.slice(1);
export const getServerHash = () => "";

export function setHash(id) {
  const url = `${window.location.pathname}${window.location.search}${id ? `#${id}` : ""}`;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENT));
}

const noopSubscribe = () => () => {};
export const searchParamStore = (key) => [noopSubscribe, () => new URLSearchParams(window.location.search).get(key), () => null];
