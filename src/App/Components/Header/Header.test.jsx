import React, { act } from 'react';
import { vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider, useProvided } from 'nonaction';
import { TextContainer } from '../../Container';
import { ThemeProvider } from '../../Theme';
import Header from './index.js';

import Preview from '../Markdown/Previewer/Preview.js';

function TestPreview() {
  const [source] = useProvided(TextContainer);
  return <div className="preview markdown-body"><Preview source={source} /></div>;
}

const renderHeader = (withPreview = false) =>
  render(
    <ThemeProvider>
      <Provider inject={[TextContainer]}>
        <Header />
        {withPreview && <TestPreview />}
      </Provider>
    </ThemeProvider>,
  );

// Narrow tiers hide labels with CSS, so every control must keep an accessible
// name that does not depend on its visible text.
test('<Header /> controls keep accessible names at every breakpoint', () => {
  renderHeader();
  expect(
    screen.getByRole('link', { name: 'For agents' }).getAttribute('href'),
  ).toBe('/for-agents.html');
  expect(
    screen.getByRole('link', { name: 'Privacy' }).getAttribute('href'),
  ).toBe('/privacy');
  const fileInput = screen.getByLabelText('Import a Markdown or .mmd file');
  expect(fileInput.getAttribute('type')).toBe('file');
  expect(fileInput.getAttribute('accept')).toBe(
    '.md,.markdown,.mdown,.mkd,.mmd',
  );
  expect(screen.getByRole('button', { name: 'Export to .pdf' })).toBeTruthy();
  expect(screen.getByRole('button', { name: /^Theme:/ })).toBeTruthy();
  expect(
    screen.getByRole('link', { name: 'View source on GitHub' }),
  ).toBeTruthy();
});

test('<Header /> separates the link group from the in-app controls', () => {
  renderHeader();
  const github = screen.getByRole('link', { name: 'View source on GitHub' });
  const agents = github.previousElementSibling;
  const privacy = agents.previousElementSibling;
  const separator = privacy.previousElementSibling;
  expect(agents.classList.contains('agents-link')).toBe(true);
  expect(privacy.classList.contains('privacy-link')).toBe(true);
  expect(separator.classList.contains('menu-separator')).toBe(true);
  expect(separator.getAttribute('aria-hidden')).toBe('true');
  expect(separator.previousElementSibling.classList.contains('theme-toggle')).toBe(
    true,
  );
});

test('<Header /> prepareExport drops a stale print title when the document has no heading', async () => {
  renderHeader(true);
  document.title = 'Markdown to PDF';
  await waitFor(() => {
    if (!window.md2pdf) throw new Error('bridge missing');
  });
  await act(async () => {
    window.md2pdf.setMarkdown('# Quarterly Report\n');
  });
  await window.md2pdf.prepareExport();
  expect(document.title).toBe('Quarterly Report');
  await act(async () => {
    window.md2pdf.setMarkdown('No heading here.\n');
  });
  await window.md2pdf.prepareExport();
  expect(document.title).toBe('Markdown to PDF');
});

test('a print shortcut during an update waits for the new heading', async () => {
  renderHeader(true);
  const print = vi.spyOn(window, 'print').mockImplementation(() => {
    window.dispatchEvent(new Event('beforeprint'));
  });
  try {
    const shortcut = new KeyboardEvent('keydown', {
      key: 'p', ctrlKey: true, cancelable: true,
    });
    act(() => {
      window.md2pdf.setMarkdown('~~~\n# Wrong\n~~~\n\n東京 &amp; C#\n---');
      window.dispatchEvent(shortcut);
    });
    expect(shortcut.defaultPrevented).toBe(true);
    await waitFor(() => expect(print).toHaveBeenCalledTimes(1));
    window.dispatchEvent(new Event('focus'));
    expect(document.title).toBe('東京 & C#');
    window.dispatchEvent(new Event('afterprint'));
    expect(document.title).toBe('Markdown to PDF');
  } finally {
    print.mockRestore();
  }
});

test('<Header /> keeps the brand title in the DOM', () => {
  const { container } = renderHeader();
  expect(container.querySelector('.brand-title').textContent).toBe(
    'Markdown to PDF',
  );
});
