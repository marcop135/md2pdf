export const DEFAULT_TITLE = 'Markdown to PDF';

// Keep non-Latin headings usable in browsers that name files from the path.
export const toFilenameSlug = (raw) =>
  Array.from((raw ?? '').normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu, '-'))
    .slice(0, 100)
    .join('')
    .replace(/^-|-$/g, '');

export const sanitizeForFilename = (raw) =>
  (raw ?? '')
    .replace(/[\\/:*?"<>|\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// The editor updates before React commits the deferred, lazy-loaded preview.
// Keep the source in memory only, never on a DOM attribute.
let renderedSource;
const waiters = new Set();

export function commitPreview(source) {
  renderedSource = source;
  for (const notify of waiters) notify();
  return () => { renderedSource = undefined; };
}

export const isPreviewCurrent = (source) => renderedSource === source;

export function waitForPreview(source) {
  if (renderedSource === source) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const ready = () => {
      if (renderedSource !== source) return;
      clearTimeout(timer);
      waiters.delete(ready);
      resolve();
    };
    const timer = setTimeout(() => {
      waiters.delete(ready);
      reject(new Error('Preview did not finish rendering'));
    }, 10000);
    waiters.add(ready);
  });
}

export function extractHeading(preview) {
  const heading = preview?.querySelector('h1,h2,h3,h4,h5,h6');
  if (!heading) return '';
  const copy = heading.cloneNode(true);
  for (const img of copy.querySelectorAll('img')) img.replaceWith(img.alt);
  for (const br of copy.querySelectorAll('br')) br.replaceWith(' ');
  return sanitizeForFilename(copy.textContent);
}
