<a href="https://md2pdf.marcopontili.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/readme-dark.png">
    <img alt="Markdown to PDF: write Markdown, save a PDF, nothing leaves your browser" src=".github/brand/readme-light-blue.png">
  </picture>
</a>

# Markdown to PDF

You have a Markdown file and need a PDF: a report, a CV, meeting notes. Open the app, paste or drop the file, and save it as a PDF. No account, no upload, no install, and it keeps working offline.

**Live app: [md2pdf.marcopontili.com](https://md2pdf.marcopontili.com)**

## Example: Convert a quarterly report to PDF

Paste this excerpt from the report shown below into the editor. Use `#` for the title, `##` for a section heading and `|` to separate table columns.

```markdown
# Quarterly report

**Markdown to PDF** renders GitHub-flavored Markdown in your browser and prints it to PDF. Nothing is uploaded.

## Highlights

| Area    | Status  | Owner |
| ------- | ------- | ----- |
| Editor  | Shipped | Ana   |
| Preview | Shipped | Luca  |
| Export  | Beta    | Mia   |
```

The preview updates as you type. On desktop it appears beside the editor. On mobile, tap **Preview**.

Choose **Export to .pdf**, then **Save as PDF** in the print dialog. The first heading supplies the suggested filename.

To use your own document, drag a `.md` or `.mmd` file into the editor or use the import button. The file size limit is 2 MB.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/desktop-dark.png">
    <img alt="Desktop: editor and live preview with a table, task list, code block, and Mermaid diagram" src="docs/readme/desktop-light.png" width="100%">
  </picture>
</p>

<p align="center">Desktop: Markdown and the quarterly report preview side by side</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/mobile-dark.png">
    <img alt="Mobile: the same document on a phone, Preview tab, with Import, Export, theme and GitHub in the toolbar" src="docs/readme/mobile-light.png" width="390">
  </picture>
</p>

<p align="center">Mobile: the same report in the Preview tab</p>

## Features

- **Themes:** Follow the system theme or choose light or dark from the toolbar.
- **GitHub-flavored Markdown**: tables, task lists, footnotes, and syntax-highlighted code.
- **Mermaid diagrams** from fenced `mermaid` code blocks.
- **Layout control** through allow-listed inline HTML and `<style>` blocks, for CVs and reports.
- **Installable and offline** as a PWA after the first visit.
- **Agent bridge**: Claude Code, Codex, Grok Build, and Cursor can use [`md2pdf-export`](docs/agent-surface.md) with a browser connection to export PDFs through `window.md2pdf`.

## Privacy

Documents stay in the browser tab; nothing is uploaded for conversion or stored. Page views are counted with cookieless, self-hosted Matomo that honours Do Not Track; see the [privacy notice](https://md2pdf.marcopontili.com/privacy).

## Security

- **Sanitized rendering.** Raw HTML is parsed with `rehype-raw`, then `rehype-sanitize` keeps only an allow-list of tags and attributes. Scripts, event handlers, and `javascript:` links are removed.
- **Mermaid** runs with `securityLevel: 'strict'`.
- **Content Security Policy** allows scripts from the app's own origin and self-hosted Matomo only. Images with an `https` address in a document load from their host.
- **Hosting:** HTTPS behind Cloudflare, with HSTS, `nosniff`, `frame-ancestors 'none'`, and a strict Permissions-Policy.

Report vulnerabilities as described in [SECURITY.md](./SECURITY.md).

## Built with

| Layer | Stack |
| --- | --- |
| Frontend | React 19, CodeMirror 6, react-markdown, remark-gfm, rehype-raw, rehype-sanitize, highlight.js, Mermaid, styled-components |
| Framework and build | Vite, vite-plugin-pwa (Workbox) |
| Backend | None: a static single-page app; conversion runs in the tab |
| Server | Apache behind Cloudflare, deployed from GitHub Actions |

## Development

```bash
git clone https://github.com/marcop135/md2pdf.git
cd md2pdf
npm ci
npm start          # http://localhost:5173
```

More commands: [docs/commands.md](docs/commands.md).

## Acknowledgements

Started as a fork of [realdennis/md2pdf](https://github.com/realdennis/md2pdf) (MIT); thanks to Dennis for the original app. This version adds Mermaid, GitHub-flavored Markdown, offline support, the agent bridge, tests, and CI.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md), then [report a bug](https://github.com/marcop135/md2pdf/issues/new?template=bug.yml) or [request a feature](https://github.com/marcop135/md2pdf/issues/new?template=feature.yml).

## Author

[Marco Pontili](https://marcopontili.com)

## License

[MIT](./LICENSE)
