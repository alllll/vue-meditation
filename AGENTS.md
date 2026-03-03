# 🧭 AGENTS.md

## 📦 Project Overview

This repository is a small Vue 3 + TypeScript meditation app built with Vite. It uses **Pinia** for state management, **ESLint** (with `@vue/eslint-config-typescript`), **Prettier**, and **Oxlint**.

The following sections give the commands you’ll need when working on this repo and a style guide that all contributors should follow.

---

## 🚀 Build / Lint / Test Commands

| Purpose                    | Script                | Notes                                                   |
| -------------------------- | --------------------- | ------------------------------------------------------- |
| Start dev server           | `npm run dev`         | Hot‑reload, serves at http://localhost:5173 by default. |
| Production build           | `npm run build`       | Runs type‑check + Vite build. Output in `dist/`.        |
| Preview built site         | `npm run preview`     | Serves the compiled output locally.                     |
| Only build (no type check) | `npm run build-only`  | Useful for CI that already ran `type-check`.            |
| Type‑check only            | `npm run type-check`  | Uses `vue-tsc --build`.                                 |
| Lint all files             | `npm run lint`        | Runs both ESLint and Oxlint.                            |
| ESLint fix                 | `npm run lint:eslint` | Fixes lint errors, uses cache for speed.                |
| Oxlint fix                 | `npm run lint:oxlint` | Lints all TS/JS files.                                  |
| Format code                | `npm run format`      | Prettier writes in place (experimental‑cli).            |

### Running a single test

The repo uses **Vitest** under the hood via Vite’s built‑in test runner.

```bash
# Run a single test file by path
vitest --run <path/to/__tests__/foo.test.ts>

# Or run a specific test case using its name pattern
vitest -t "should calculate duration"
```

If you prefer the npm script wrapper:

```bash
npm test -- --run <file>   # for file‑level
npm test -- -t "case"      # for pattern
```

(There is no dedicated `test` script because Vite automatically exposes Vitest.)

---

## 📝 Code Style Guidelines

All code should follow the rules defined in `eslint.config.ts`, `tsconfig.json`, and Prettier. Below are some key conventions.

### Imports

- Use absolute imports based on `baseUrl` set to `src/` (configured via `tsconfig.json`).
- Group imports:
  1. **External** packages (`vue`, `pinia`, etc.) – alphabetical.
  2. **Internal** relative paths – keep same‑folder first, then deeper.
  3. Blank line between groups.
- Prefer named imports; default imports only when the module exports a single thing.

### Formatting

- Prettier is the source of truth: run `npm run format` before committing.
- Enforce 2‑space indentation (TS/JS) and 4‑space for Vue templates.
- Trailing commas are required in multiline objects/arrays.
- Line length capped at 120 characters.

### TypeScript Usage

- All public APIs should have explicit types; avoid `any` unless absolutely necessary.
- Use `interface` for shapes that represent data (e.g., `Meditation`).
- Prefer `const` over `let` when the binding never changes.
- When a function returns a Promise, annotate it: `async function foo(): Promise<void> { … }`

### Naming Conventions

| Kind              | Pattern                                     |
| ----------------- | ------------------------------------------- |
| Component file    | PascalCase.vue (e.g., `MeditationCard.vue`) |
| Store module      | snake_case.ts (e.g., `meditation.store.ts`) |
| State property    | camelCase (`isPlaying`)                     |
| Action / Mutation | camelCase (`startTimer`)                    |
| Constants         | UPPER_SNAKE_CASE (`MAX_DURATION_MS`)        |
| Types/Interfaces  | PascalCase (`MeditationProps`)              |

### Error Handling

- Use `try/catch` around async operations that can fail (e.g., API calls).
- Convert caught errors to a user‑friendly message via a helper like `formatError(e)`.
- Do not swallow errors silently; always log them with `console.error` or a logging service.

### Testing

- Tests live in `<component>/__tests__/`. Use descriptive names: `MeditationCard.spec.ts`.
- Prefer `describe` blocks per component, with nested `it` for each behaviour.
- Mock external dependencies (e.g., Pinia stores) using Vitest’s mocking utilities.

---

## 📚 Additional Resources

- **ESLint** config: `eslint.config.ts`
- **TypeScript** config: `tsconfig.json` + `tsconfig.app.json`
- **Prettier** rules are in `package.json` (`prettier` field).
- **Vite** build settings: `vite.config.ts`

---

## 🔍 Cursor / Copilot Rules

No custom cursor or Copilot instruction files were found in this repository. If you add `.cursor/rules/` or `.github/copilot-instructions.md`, please update this file accordingly.
