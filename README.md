# @sorting-lab/array-sort

Array sorting algorithm comparison library — teaching baseline against the
engine `Array.prototype.sort`, with controllable customization (custom
comparators, order, in-place policy, pivot strategies, TypedArray fast path).

> Scope of this increment: **P0 (toolchain) + P1 (bubble sort)** only.
> Later phases (P2–P5) land more algorithms, hybrid sort, and benchmarks.

## Scripts

- `npm test` — run unit tests (Vitest)
- `npm run typecheck` — `tsc --noEmit`
- `npm run lint` / `npm run lint:fix` — ESLint flat config
- `npm run format` / `npm run format:check` — Prettier
- `npm run spell` — cspell
- `npm run bench` — Vitest `bench` API (real cases land in P5)

## Conventions

- ESLint flat config + typescript-eslint (no `any`), Prettier, commitlint
  conventional with stage scopes (`p0`..`p5`, `utils`, `types`, `test`,
  `bench`, `docs`, `chore`), cspell, Vitest coverage ≥ 95%.
