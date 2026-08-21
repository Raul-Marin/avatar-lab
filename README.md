# Avatar Lab

A browser lab for brand SVG avatars. Choose **Popi** or **Coni**, pick a pose, then export a still drawing, a loading animation, or a tiny icon for transitions.

Website: [avatars.bible-strong.app](https://avatars.bible-strong.app) · Source: [GitHub](https://github.com/smontlouis/bible-strong-avatar-lab)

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
- **TypeScript** in strict mode.
- **Vite 8** for development and production.
- **SVG files** under `public/brand/popi` and `public/brand/coni`.
- **Tailwind CSS 4** and reusable components under `src/components/ui/`.
- **Vitest** covers the catalog, recipes, and selection persistence.

## Persistence and privacy

There is no remote backend. The selected avatar, pose and recipe are stored in the browser's local storage.

## License

Avatar Lab is licensed under the [GNU Affero General Public License v3.0](./LICENSE).
