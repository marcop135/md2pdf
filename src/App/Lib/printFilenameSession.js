import { DEFAULT_TITLE, toFilenameSlug } from './printTitle.js';

const SAFETY_TIMEOUT_MS = 30_000;

/** @type {import('./printFilenameSession.js').PrintFilenameSessionInternal | null} */
let activeSession = null;

const setTitleText = (title) => {
  document.title = title;
  const titleEl = document.querySelector('title');
  if (titleEl) titleEl.textContent = title;
};

const installTitleGuard = (heading) => {
  const titleEl = document.querySelector('title');
  if (!titleEl || typeof MutationObserver === 'undefined') return null;

  const observer = new MutationObserver(() => {
    if (document.title !== heading) document.title = heading;
    if (titleEl.textContent !== heading) titleEl.textContent = heading;
  });
  observer.observe(titleEl, {
    characterData: true,
    childList: true,
    subtree: true,
  });
  return observer;
};

/**
 * Begin a print filename session: set document.title, guard it, optionally
 * rewrite the URL to a heading slug, and register deferred restore listeners.
 * See docs/print-filename.md for browser notes.
 *
 * @param {string} heading - sanitized heading from extractHeading
 * @returns {boolean} true when a session started
 */
export const beginPrintFilenameSession = (heading) => {
  if (!heading) return false;

  // The export button begins a session and window.print() then fires
  // beforeprint, which begins it again. Restarting would restore the title and
  // URL and re-capture them mid-print; for the same heading there is nothing
  // to do.
  if (activeSession && activeSession.heading === heading) return true;

  endPrintFilenameSession();

  const originalTitle = document.title;
  const originalUrl =
    window.location.pathname + window.location.search + window.location.hash;
  const slug = toFilenameSlug(heading);

  setTitleText(heading);
  if (slug) window.history.replaceState(null, '', `/${slug}`);

  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    activeSession = null;

    observer?.disconnect();
    window.removeEventListener('afterprint', end);
    window.removeEventListener('pointerdown', end, true);
    window.removeEventListener('keydown', end, true);
    if (safetyTimer !== null) window.clearTimeout(safetyTimer);

    setTitleText(originalTitle || DEFAULT_TITLE);
    window.history.replaceState(null, '', originalUrl);
  };

  const observer = installTitleGuard(heading);
  window.addEventListener('afterprint', end);
  window.addEventListener('pointerdown', end, true);
  window.addEventListener('keydown', end, true);
  const safetyTimer = window.setTimeout(end, SAFETY_TIMEOUT_MS);

  activeSession = { end, heading, safetyTimer };
  return true;
};

// The timer bounds preparation only. A native save sheet can stay open longer.
export const markPrinting = () => {
  if (activeSession) window.clearTimeout(activeSession.safetyTimer);
};

/** End the active print filename session and restore title/URL. Idempotent. */
export const endPrintFilenameSession = () => {
  activeSession?.end();
  activeSession = null;
};
