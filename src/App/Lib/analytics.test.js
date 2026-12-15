import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { APP_EVENTS, trackAppEvent, trackEditorView, trackSkill } from './analytics.js';

beforeEach(() => {
  vi.stubGlobal('location', new URL('https://md2pdf.marcopontili.com/Private-Heading'));
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({}));
});

afterEach(() => vi.unstubAllGlobals());

test('page views and events use only fixed editor metadata during print', () => {
  trackEditorView();
  trackAppEvent(APP_EVENTS.export);
  trackAppEvent(APP_EVENTS.import);
  trackSkill('preflight', 'failure');
  expect(fetch).toHaveBeenCalledTimes(4);
  for (const [url, options] of fetch.mock.calls) {
    expect(url).toBe('https://mt.marcopontili.com/m/');
    expect(options.credentials).toBe('omit');
    expect(new Request(url, options).redirect).toBe('follow');
    expect(options.referrerPolicy).toBe('no-referrer');
    expect(options.body.get('url')).toBe('https://md2pdf.marcopontili.com/');
    expect(options.body.get('action_name')).toBe('Markdown to PDF');
    expect(options.body.toString()).not.toContain('Private');
  }
  expect(Object.fromEntries(fetch.mock.calls[3][1].body)).toMatchObject({
    e_c: 'Skill', e_a: 'preflight', e_n: 'failure',
  });
});

test('rejects arbitrary event fields', () => {
  trackSkill('export', 'Private error');
  trackSkill('Private document', 'success');
  trackAppEvent('Private heading');
  expect(fetch).not.toHaveBeenCalled();
});

test.each([{ doNotTrack: '1' }, { globalPrivacyControl: true }, { onLine: false }])(
  'skips tracking for %o', preferences => {
    vi.stubGlobal('navigator', preferences);
    trackEditorView();
    trackSkill('import', 'success');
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
