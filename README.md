# Avatar Lab

A browser lab for brand SVG avatars. Choose **Popi** or **Coni**, pick a pose, then export a still drawing, a loading animation, or a tiny icon for transitions.

The application runs entirely in the browser. The current character, pose and recipe are stored locally. No account or backend is required.

## Getting started

### Requirements

- Node.js 22.12 or newer
- pnpm 10.34 (declared by the repository's `packageManager` field)

### Install and run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Available commands

| Command           | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `pnpm dev`        | Start Vite in development mode.                      |
| `pnpm typecheck`  | Run TypeScript in strict, no-emit mode.              |
| `pnpm test`       | Run the Vitest suite once.                           |
| `pnpm test:watch` | Run Vitest in watch mode.                            |
| `pnpm build`      | Create a production build in `dist/`.                |
| `pnpm preview`    | Serve the production build locally.                  |
| `pnpm format`     | Format the repository with Prettier.                 |
| `pnpm check`      | Run formatting, type checking, tests, and the build. |

## Technical overview

- **React 19** for the picker UI.
- **Vite 8** for development and production builds.
- **TypeScript** in strict mode.
- **Vitest** for focused domain tests.
- Catalog data and selection parsing stay framework-independent under `src/features/catalog/`.
- Motion recipes and SMIL wrapping live under `src/features/motion/`.
- The visible lab UI lives under `src/features/picker/`.

## License

AGPL-3.0-only.
