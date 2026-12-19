# Devalue Viewer Extension

## Code Style

- Comments are appropriate only in three instances; no other comments are allowed
  - Section comments (`/* -- Runes -- */`, `/* -- Event Handlers -- */`)
  - Comments that call out a workaround or hack to avoid a bug in an external dependency
  - `HACK:` comments that flag a known shortcut in this codebase. Only the user adds these: never write a new one, but leave existing ones in place
- oxfmt owns formatting: tabs, single quotes, trailing commas, 120 columns. It also sorts imports (packages, then `#lib/*`, then `$app/*`, then relative paths, with no blank lines between groups) and Tailwind classes.
- Sort alphabetically wherever order doesn't matter: object keys, interface members, destructured props, named exports, element and component attributes, and CSS declarations. Spreads go first, or last when the caller's values must win.
- Separate logical steps with blank lines, such as between declarations, an `await` and what follows it.

### TypeScript

- Import from `src/lib` through the `#lib/*` alias, with a `.ts` extension for TypeScript modules (`#lib/api/item.ts`). Components import nearby components with relative paths.
- Mark type-only imports inline: `import { type Item, updateItem } from '#lib/api/item.ts'`.
- Declare top-level functions with `function`, and export them inline: `export function a() {}`
- Use `interface` for object shapes and `type` for unions and aliases.
- ESLint forbids `any`, non-null assertions and shadowed names. `erasableSyntaxOnly` is on, so no enums, namespaces or parameter properties.
- Keep guard clauses on one line: `if (!category || !name) return;`.

### Svelte Components

- Use PascalCase file names, and group related components in a folder (`Grocery/`).
- A `<script lang="ts" module>` block holds constants and exported types (`export type FormItem`) and comes before the instance script.
- In components with state or event handlers, order the instance script as: imports, `interface Props`, non-reactive setup (controllers, context getters), `/* -- Runes -- */`, then `/* -- Event Handlers -- */`. Keep both section comments even when a section is empty.
- Declare props as `let { a, b = 'default', ...rest }: Props = $props();`. Callback props are named `onX`; optional snippets render with `{@render handle?.()}`.
- Event handlers are function declarations named `handleX` (`handleSubmit`, `handleItemClick`). Inline arrows are fine for one-liners.
- Local state seeded from a prop is a writable `$derived` (`let name = $derived(item?.name ?? '')`): it resets when the prop changes and can be assigned for optimistic updates.
- Use the array form for conditional classes: `class={['container', { bought: item.isBought }]}`. Expose variants and flags as data attributes (`data-variant={variant}`, `data-full-width={fullWidth || undefined}`) and style those.
- Icons are kebab-case SVG files in `common/icons/` that draw with `currentColor`. Import them as components through `@poppanator/sveltekit-svg` with the `?component` query (`import AddIcon from './common/icons/add.svg?component'`); attributes passed to the component land on the `<svg>`, and SVGO optimizes them at build time.
- Contexts use Svelte's `createContext` and hold a getter (`() => string[]`) so the value stays reactive.
- After editing a component, run the Svelte autofixer (Svelte MCP server or the `svelte-code-writer` skill).

### Styling

- Style components in their scoped `<style>` block with nested plain CSS. Tailwind utility classes appear only on `<html>` and `<body>` in `src/app.html`.
- Use Tailwind's theme variables instead of literal values: `var(--color-zinc-800)`, `var(--shadow-md)`, `var(--font-serif)`. Zinc is for surfaces and text, blue for actions and focus.
- Style UI SDK parts by giving them a `class` and targeting it from a `:global` block under a local wrapper (`.form :global { .text-field { … } }`), or through `[data-slot='…']`. Style states through the data attributes UI SDK sets (`data-checked`, `data-highlighted`, `data-open`, `data-starting-style`, `data-ending-style`), not JavaScript.
- Wrap the styles of reusable `common/` components in `@layer components` so styles from the components using them win.
- Write media queries in range syntax: `@media (width >= 481px)`. The breakpoints are 481px and 991px.
- Preflight resets headings, so headings set their own `font-size` and `font-weight`.
- `.container` is an app class; `src/app.css` neutralizes Tailwind's `container` utility so the two don't clash.

## UI SDK

- It's a beta pinned to an exact version. Read the docs that ship with it in `node_modules/@ui-sdk/svelte/docs/` (`components/*.md`, `core.md`) or use the `ui-sdk` skill, rather than memory or the website, which may describe another version.
- Prefer a UI SDK component, controller or helper over hand-written behavior. Take over a part's markup with its `render` snippet: `{#snippet render({ props })}<button {...props} class="…">…</button>{/snippet}`.
- Open dialogs through a controller (`createDialogController()`) and `common/Modal.svelte`, which focuses the element marked `data-autofocus`.
- Build behavior UI SDK lacks as a primitive with `definePrimitive` and `createParts`, like `common/sortable.ts`.
- When a click and a focus handler fight, tell input sources apart with `isFocusFromKeyboard()` and `sourceOf()` from `@ui-sdk/core`.

## Dependencies
