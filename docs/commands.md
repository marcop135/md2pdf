# Commands

| Command | Purpose |
| --- | --- |
| `npm start` or `npm run dev` | Start Vite on port 5173 by default |
| `npm test` | Vitest suite |
| `npm run test:watch` | Vitest in watch mode |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run changelog:lint` | Validate `CHANGELOG.md` |
| `npm run verify:agent-readiness` | Check agent discovery files and the `window.md2pdf` wiring |
| `npm run meta:lint` | Check built page titles (30-65 characters) and descriptions (70-160) in `dist/` |
| `npm run icons:sync` | Render PWA icons from `public/favicon*.svg` |
| `npm run brand:images` | Render the README, og:image, and GitHub social images (`brand:images:check` reports stale ones) |
| `npm run readme:screenshots` | Capture the quarterly report on desktop and mobile in both themes while the dev server runs |
