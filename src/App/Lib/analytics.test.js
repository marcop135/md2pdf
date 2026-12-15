import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { APP_EVENTS, trackAppEvent, trackEditorView } from './analytics.js';

beforeEach(() => {
  vi.stubGlobal('location', new URL('https://md2pdf.marcopontili.com/Private-Heading'));
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({}));
});

afterEach(() => vi.unstubAllGlobals());

test('page views and events use only fixed editor metadata during print', () => {
  trackEditorView();
  trackAppEvent(APP_EVENTS.export);
  trackAppEvent(APP_EVENTS.import);
  expect(fetch).toHaveBeenCalledTimes(3);
  for (const [url, options] of fetch.mock.calls) {
    expect(url).toBe('https://mt.marcopontili.com/m/');
    expect(options.credentials).toBe('omit');
    expect(new Request(url, options).redirect).toBe('follow');
    expect(options.referrerPolicy).toBe('no-referrer');
    expect(options.body.get('url')).toBe('https://md2pdf.marcopontili.com/');
    expect(options.body.get('action_name')).toBe('Markdown to PDF');
    expect(options.body.toString()).not.toContain('Private');
  }
});

test('rejects arbitrary event fields', () => {
  trackAppEvent('Private heading');
  expect(fetch).not.toHaveBeenCalled();
});

test.each([{ doNotTrack: '1' }, { globalPrivacyControl: true }, { onLine: false }])(
  'skips tracking for %o', preferences => {
    vi.stubGlobal('navigator', preferences);
    trackEditorView();
    expect(fetch).not.toHaveBeenCalled();
  },
);

test('skips local builds and tolerates blocked requests', () => {
  fetch.mockImplementation(() => { throw new Error('blocked'); });
  expect(() => trackAppEvent(APP_EVENTS.export)).not.toThrow();
  vi.stubGlobal('location', new URL('http://localhost:5173/'));
  trackEditorView();
  expect(fetch).toHaveBeenCalledTimes(1);
});
