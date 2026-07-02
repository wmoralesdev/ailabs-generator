# AGENTS.md

## Cursor Cloud specific instructions

`ailabs-generator` is a single **TanStack Start** (React 19 / Vite 7 / Nitro, SSR) web app for
authoring, previewing, and exporting branded social graphics. There is **no database and no
external service** — content is static TypeScript in `src/content/` and templates live in
`src/designs/` and `src/components/templates/`. Package manager is **pnpm** (Node 22).

Standard commands are defined in `package.json` scripts (`dev`, `build`, `preview`, `test`,
`lint`, `typecheck`, `remotion:studio`, `remotion:render`) — use those directly.

Non-obvious caveats:

- **Web app runs on port 3000** (`pnpm dev`). It is the only service required to test the
  product end to end. The core flow is: pick a design in the sidebar → preview renders →
  **Export PNG** downloads the graphic (via `html-to-image`, client-side).
- **`PASSWORD` env var gates the app.** If `PASSWORD` is set (`src/server.tsx`), the app hides
  behind a login page. Leave it **unset** for normal development/testing so the app runs open.
- **`pnpm lint` needs `eslint` installed.** `eslint` is only a peer dependency of
  `@tanstack/eslint-config`, so it is listed explicitly in `devDependencies`; a normal
  `pnpm install` provides it. If lint reports `eslint: not found`, run `pnpm install`.
- **`pnpm test` currently reports "No test files found" and exits non-zero.** There are no
  Vitest test files in the repo yet — this is expected, not a broken setup.
- **Remotion is the optional video-export surface.** `pnpm remotion:studio` (port 3001)
  previews compositions in `src/remotion/`; `pnpm remotion:render` renders to `out/`. Not
  required for the primary PNG workflow.
