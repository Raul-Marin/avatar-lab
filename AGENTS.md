# AGENTS.md

## Project

Avatar Lab is a standalone React 19 + Vite 8 lab for brand SVG avatars,
loaders and transition icons.
Read `CONTEXT.md` before changing selection or persistence semantics.

## Commands

```bash
pnpm dev
pnpm typecheck
pnpm test
pnpm build
pnpm check
```

## Engineering rules

- Use TypeScript in strict mode.
- Keep catalog data and selection parsing framework-independent.
- Do not use `useMemo`, `useCallback` or `memo`; React Compiler handles memoization.
- Add or update focused tests for domain behavior.
- Run `pnpm typecheck` and the relevant test file while working, then `pnpm check` before committing.
- Keep the picker copy in English only.

## UI conventions

- Reuse components under `src/components/ui/` rather than adding one-off controls.
- Keep selection, hover and focus visually consistent across characters and poses.
- Prefer transform/opacity animation over layout animation for continuous interactions.
