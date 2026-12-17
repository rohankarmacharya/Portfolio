# Portfolio: conventions

Single-page Next.js 16 (App Router) portfolio. React 19, Tailwind CSS v4, `motion`, TypeScript (strict).
Conventions are adapted from the SBR Success frontend, translated from a monorepo to a single app, with that repo's inconsistencies resolved (see "Deliberate differences from SBR Success" at the end).

> **Migration status:** the repo is being migrated to these conventions step by step. Code that hasn't been migrated yet may not follow them. Every new file and every file you touch must follow them. Don't migrate files you have no other reason to touch.
>
> **Done so far:** all source is TypeScript (strict, no `any`); everything lives under `src/`; files are layered into `components/shared`, `components/modules/<feature>`, `content/`, `hooks/`, `lib/` and `types/` with kebab-case names; import order, the no-`../` rule and the layer boundaries are enforced by ESLint; shared `Section`, `cn` and `revealOnScroll` are in use. **Not done yet:** `SectionHeading` and the `components/ui` primitives (`Button`, `Badge`, `Card`, ...), whose patterns are still duplicated inline; splitting `content/portfolio-data.ts` into per-module files and moving inline copy into it; and the server/client split of `page.tsx`.

This Next.js version may differ from your training data. Before using a Next API you're unsure of, read the matching guide in `node_modules/next/dist/docs/`.

## Ground rules

These override everything else in this file. The sections below give the detail for each one.

1. **SBR Success is read-only.** The repo at `~/Documents/sbr-stats-monorepo` is a reference only. Never write, edit, create or delete anything there, and never run anything in it: no `git`, `npm`, `make`, scripts, tests or builds, not even read-only commands. Only read its files.
2. **TypeScript only, no `any`.** Every new file is `.ts` or `.tsx`, and every `.js`/`.jsx` file you touch is converted. The type `any` is never allowed: not written, not cast to, not hidden behind `eslint-disable`. See [TypeScript](#typescript).
3. **American English everywhere:** UI copy, `aria-label`/`alt` text, code identifiers, comments, docs and commit messages. Examples: color, behavior, center, optimize, organization, favorite, traveling, gray. Keep the accent in "résumé" in user-facing copy. Write `resume` in file names and identifiers.
4. **No em dashes, anywhere.** Never use the em dash character (U+2014) in code, comments, UI copy, metadata, docs, Markdown, commit messages or replies. Rewrite the sentence instead:
   - a colon introduces an explanation or a list (`Floating tech badges: decorative, hidden from screen readers`);
   - a comma or parentheses set off an aside;
   - a period splits two thoughts into two sentences;
   - page titles use a pipe (`Name | Role`);
   - an empty table cell says `n/a` or `none`.
     A hyphen is fine inside compound words (`load-bearing`), and an en dash is only for numeric ranges (`24–48 hours`).
5. **Consistency at every level.**
   - Repo: the same folder layout, naming, export style, file shape and patterns everywhere.
   - UI: the same tokens, type scale, spacing, radii, motion and interaction states everywhere.
   - When an existing pattern already solves the problem, follow it, even if you'd do it differently.
   - If a pattern itself is wrong, raise it and change every instance together. Never fork a one-off.
6. **No redundancy.**
   - Each piece of logic, markup pattern, copy string, constant and type is defined once and reused.
   - Before writing anything, search for an existing implementation.
   - Duplicates found while working get reported, not copied.
7. **Use shared components.**
   - Build UI from `ui/` primitives and `shared/` composites. Check the [registry](#shared-components-and-primitives-registry) first.
   - If nothing fits, extend an existing component with a variant or prop.
   - Create a new shared component only when a pattern is used in 2+ places (the 2+ rule), and add it to the registry.
8. **UI follows the component layers.** Every piece of UI lives in its layer: `components/ui/` → `components/shared/` → `components/modules/<feature>/` → `app/`. Each layer imports only from the layers below it. Modules compose primitives and composites instead of re-styling raw elements that a primitive already covers (no hand-built buttons, cards, badges or overlays). See [Component layers](#component-layers).

There is no API or database layer in this repo, so there are no rules for them.

## Commands

**Run every project command through `make <target>`.** Run `make` on its own for the list; the `Makefile` is the source of truth, so the list isn't repeated here.

- Never run tools directly (`npx eslint`, `npx next`, `npx prettier`, `npx tsc`), so every session and machine uses the same command and flags.
- Each target delegates to an npm script in `package.json`, which stays the single definition of the command (Vercel and CI call the npm scripts). To add a command: add the npm script, then a Makefile target and a `help` line for it. Never one without the other.
- Targets that need dependencies reinstall them from the lockfile when `package-lock.json` changed.
- **A change is done only when `make check` passes.**
- **No visual QA by Claude.** Never use Playwright, headless browsers, screenshots, or start a server (`make dev`, `make start`) to check the UI. The owner verifies every change on the Vercel preview and reports back. After `make check` passes, list what to look at instead (e.g. "check the hero tagline at 320px, both themes").

## Git workflow

- **Claude never runs `git add`, `git commit`, `git push`, or anything that rewrites history** (`reset`, `rebase`, `commit --amend`, `merge`). The owner stages, commits and pushes every change.
- **Never change files on `main`.** Before the first edit of a task, run `git branch --show-current`:
  - On `main`: create a feature branch from the latest `main` first, then make the changes there:
    `git fetch origin main && git switch -c <type>/<short-name> origin/main && git branch --unset-upstream`.
    `<type>` is a commit type (`feat`, `fix`, `style`, `chore`, `docs`, ...) and `<short-name>` is kebab-case, e.g. `feat/contact-form`. Unsetting the upstream stops a later `git push` from targeting `main`.
  - On a feature branch: keep working there if it is the branch for this task. If it belongs to another task, say so and ask before changing anything.
  - Creating a new feature branch is the only branch command Claude runs. It never switches to, deletes or renames existing branches.
- Claude leaves its changes uncommitted in the working tree. When a change is done, it ends with a suggested commit message that passes the commit-msg hook (see "Commit messages" below), e.g. `refactor: extract section heading and replace 9 inline headings`.

### Commit messages

Husky runs `commitlint` on every commit (`commitlint.config.mjs`). A message that breaks a rule is rejected, so write it correctly the first time:

- **One line, under 100 characters.** No body, no footer.
- **Form:** `type: subject` or `type(scope): subject`. Types: `feat`, `fix`, `refactor`, `chore`, `style`, `docs`, `test`, `perf`, `build`, `ci`, `revert`.
- **All lowercase.** Letters, digits and single spaces only, plus these symbols: the colon after the type, and comma, semicolon and hyphen in the subject. A hyphen is also fine in the scope (`feat(tech-stack): ...`).
- **No other symbols:** no periods, parentheses in the subject, quotes, `&`, `!`, underscores, slashes or non-ASCII letters. Spell versions without dots (`update next to 16 4 6`).
- The subject starts and ends with a letter or digit. Use imperative mood ("add", not "added").
- Merge and revert messages that git writes itself are exempt.

### Git hooks (husky)

- **`commit-msg`:** runs the rules above.
- **`pre-push`:** runs `make check` (lint, format check and production build). A push is blocked when any of them fails. Fix the cause. Never bypass with `--no-verify`.
- Hooks install on `npm install`/`npm ci` through the `prepare` script.
- Before editing, check the current branch (see "Never change files on `main`" above).

## Folder structure

```text
src/
  app/                 # routes only: layout.tsx, page.tsx, opengraph-image.tsx, globals.css, robots.ts, sitemap.ts
  components/
    ui/                # primitives: Button, IconButton, Badge, Card, Eyebrow, Input, Label, Textarea, Dialog, icons
    shared/            # composites built from ui/, used by 2+ modules: Section, SectionHeading, Logo, ...
      layout/          # Section and other page-structure pieces
      motion/          # MagneticButton, AnimatedCard
    modules/           # feature code: one folder per page section. Nothing in ui/ or shared/ may import it.
      site/            # navbar, footer, command palette, scroll progress, theme toggle
      hero/  about/  tech-stack/  projects/  architecture/  ai-experience/
      journey/  personal-projects/  personality/  contact/
  content/             # all portfolio content and site config, typed (projects.ts, site.ts, sections.ts, ...)
  hooks/               # use-*.ts, reusable React hooks
  lib/
    utils/             # pure helpers: classnames.ts (cn), scroll.ts, ...
    motion/            # variants.ts (shared motion variants and easing)
    styles/            # typography.ts and other class-string constants
    theme.ts           # theme storage key, toggle, and the pre-paint init script
  types/               # cross-cutting types only (content.ts). Component prop types live in the component file.
  assets/images/       # statically imported images (next/image gets intrinsic sizes)
public/                # files served by URL (résumé PDF)
```

Path alias: `@/*` → `./src/*`. Always import through `@/`. Parent-relative imports (`../`) are banned by lint. Same-folder `./` imports are fine.

**Inside `components/`, reusability is set by the folder.** `ui/` and `shared/` are safe to use from any module. `modules/<feature>/` belongs to one section and nothing else imports it. A file specific to one section goes in that section's module folder, never at the root of `components/`, `ui/` or `shared/`. The boundary lint rules enforce this, because `components/` holding all three layers means the folder name alone no longer says what is reusable.

## Component layers

| Layer                                  | Lives in                        | May import                                                                                              | Must not import                                                                                         |
| -------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Primitive                              | `components/ui/`                | `lib/`, `types/`, third-party                                                                           | `components/shared/`, `components/modules/`, `content/`, `hooks/`                                       |
| Shared composite                       | `components/shared/`            | `components/ui/`, `lib/`, `hooks/`, `types/`                                                            | `components/modules/`, `content/` (except `site.ts` / `sections.ts`, for components like `SocialLinks`) |
| Module (feature)                       | `components/modules/<feature>/` | `components/ui/`, `components/shared/`, `lib/`, `hooks/`, `content/`, `types/`, files in its own folder | another module's folder                                                                                 |
| Route                                  | `app/`                          | everything                                                                                              | none                                                                                                    |
| `lib/`, `hooks/`, `content/`, `types/` | n/a                             | each other and third-party                                                                              | `components/` (all of it)                                                                               |

ESLint enforces these boundaries. If you need something from another module, it belongs in `components/shared/` (or `components/ui/`). Move it there. Don't import across modules.

**The 2+ rule: a pattern becomes a shared component only when it is used in two or more places.**

- **Used once:** it stays local, either inline or as a file in that module's folder. Don't extract it "for later". Example: the Hero's floating glass tags stay in `components/modules/hero/`; they are not a `Badge` variant.
- **Used 2+ times, all inside one module:** extract it as a local component in that module's folder.
- **Used 2+ times across modules:** extract it to `components/ui/` (a single element with no app knowledge) or `components/shared/` (a composite of primitives).
- When a second module needs a module-local component, move it into `components/shared/` or `components/ui/` at that point.

**Deciding the layer:**

- **`ui/`** holds a single styled element or a headless behavior wrapper with no app knowledge. It works anywhere, takes all content through props, and has no data imports.
- **`shared/`** holds composites of primitives used across modules.
- **`components/modules/<feature>/`** holds everything else for that section, including its local building blocks (e.g. `tech-chip.tsx` in `tech-stack/`).

**Keep props minimal.** Every prop and every variant value must have at least one current caller. No speculative options ("might need `align="right"` someday"). Add the option in the change that first uses it. Remove a prop or variant when its last caller goes away.

**Before writing markup, check the registry below.** If a shared component almost fits, extend it with a variant or prop. Never create a second version of an existing component.

## Shared components and primitives registry

Keep this list current. When you add a primitive or shared component, add a line here. Entries marked _(planned)_ don't exist yet; their props are proposals that get trimmed to their actual callers when built.

**ui/** (named exports, shadcn-style)

- _(planned)_ `Button` (`ui/button.tsx`): `variant` `solid | outline | link`, `size` `sm | md | lg`, `asChild` to render an `<a>`.
- _(planned)_ `IconButton` (`ui/icon-button.tsx`): round icon-only button, `size` `sm | md`; `aria-label` is required by its type.
- _(planned)_ `Badge` (`ui/badge.tsx`): pills and tags, `variant` `outline | accent`, `size` `sm | md`, `mono`.
- _(planned)_ `Card` (`ui/card.tsx`): glass surface, `radius`, `padding`, `interactive` (accent border on hover), `asChild`.
- _(planned)_ `Eyebrow` (`ui/eyebrow.tsx`): small uppercase mono label, `tone` `accent | muted`.
- _(planned)_ `Input`, `Textarea`, `Label` (`ui/input.tsx`, `ui/textarea.tsx`, `ui/label.tsx`).
- _(planned)_ `Dialog*` (`ui/dialog.tsx`): Radix Dialog parts. Provide Escape to close, focus trap, scroll lock and focus return.
- _(planned)_ Icons (`ui/icons.tsx`): only the icons used in 2+ places (`IconArrowRight`, `IconClose`, `IconSearch`). Each takes `ComponentProps<"svg">` and is `aria-hidden` by default.

**shared/** (default export plus a named `…Props` type)

- `Section` (`shared/layout/section.tsx`): full-width `<section>` band with the site gutter, the scroll offset and the vertical padding (one tighter value for every section on phones, so gaps between sections match). Props: `tone` `default | soft`, `compact` (less padding from `sm` up), plus `<section>` props (`id` makes it a nav anchor, `className` for extras like `overflow-hidden`). Server-safe.
- _(planned)_ `SectionHeading` (`shared/section-heading.tsx`): eyebrow, `h2` and description. Props API to be agreed before it is built.
- `revealOnScroll` (`lib/motion/variants.ts`, a constant, not a component): `<motion.h2 {...revealOnScroll} variants={fadeUp}>` plays the `hidden` to `show` variants once, when the element scrolls into view. It replaced a planned `Reveal` wrapper, because it is only three props and a wrapper would need polymorphic typing for `p`, `h2`, `div` and `ul`.
- _(planned)_ `AnimatedCard` (`shared/motion/animated-card.tsx`): `Card` that takes part in a reveal stagger and lifts on hover.
- `MagneticButton` (`shared/motion/magnetic-button.tsx`): a button or link (`as="a"`) with a cursor pull. Props: `as`, `strength`, plus the button or anchor props. Disabled under reduced motion. Becomes a wrapper around `Button` once that exists.
- _(planned)_ `Overlay` (`shared/overlay.tsx`): animated dialog shell (backdrop + panel) over `ui/dialog`, using Radix `forceMount` with `AnimatePresence`, so each overlay keeps its own enter and exit animation.
- `AuroraBackground` (`shared/aurora-background.tsx`): ambient background of drifting radial-gradient glows (no blur filter). Props: `interactive`, `className`.
- `VisualFrame` (`shared/visual-frame.tsx`): glass frame around a 200x150 SVG. Mounts its children only while on screen. Props: `children`, `className`, `aspect`.
- `useIsOnScreen` (`hooks/use-is-on-screen.ts`) and `loopWhile` (`lib/motion/variants.ts`): stop endless JavaScript animations off screen. Either unmount the looping element (`{isOnScreen && …}`), or keep it and pass `transition={loopWhile(isLooping, {...})}` with a resting value in `animate` when `isLooping` is false.
- _(planned)_ `Logo`, `SocialLinks`, `FormField`.

## Writing components

Primitive (`ui/`): cva variants, `cn` merging, native props spread, `data-slot`, named exports.

```tsx
// src/components/ui/badge.tsx
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export const badgeVariants = cva("inline-flex items-center rounded-full", {
  variants: {
    variant: {
      outline: "border border-border text-fg-muted",
      accent: "bg-accent-soft text-accent",
      glass: "glass-panel text-fg",
    },
    size: { sm: "px-2.5 py-1 text-[11px]", md: "px-3 py-1.5 text-xs" },
    mono: { true: "font-mono", false: "" },
  },
  defaultVariants: { variant: "outline", size: "md", mono: false },
});

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, mono, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant, size, mono }), className)} {...props} />;
}
```

Shared composite (`shared/`): built from primitives, takes content through props and `children`, exposes `className` plus `xClassName` props for its inner parts, and has JSDoc on any prop whose purpose isn't obvious.

```tsx
// src/components/shared/section-heading.tsx
export type SectionHeadingProps = {
  eyebrow: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
};

export default function SectionHeading({ eyebrow, title, align = "center", size = "lg", ...rest }: SectionHeadingProps) {
  /* ... */
}
```

Rules:

- **Composition over configuration.** Pass content as `children` or `ReactNode` props (`title`, `action`, `footer`). Don't add a boolean prop per caller.
- **No feature knowledge in `ui/` or `shared/`.** No `isProjectModal`-style props. If one caller needs something special, it passes a `className` or a slot.
- **`className` always merges last** through `cn(...)`, so callers can override. Never build classes with template literals inside `cn`.
- **Polymorphism** uses `asChild` (Radix `Slot`) on primitives, e.g. `<Button asChild><a href="…">…</a></Button>`. Use `as` only on motion wrappers (`MagneticButton as="a"`).
- **Lookups** for per-item components (project visuals) go in a typed registry, `Record<ProjectVisualKey, ComponentType>`, in that module's `visuals/index.ts`.
- **Icons:** an icon used in 2+ places lives in `ui/icons.tsx`. A single-use icon may stay inline in its component or come from `react-icons`. Never paste a second copy of an existing icon's path.
- **Accessibility:** decorative SVGs are `aria-hidden`; icon-only controls need `aria-label`; overlays use `Overlay` / `ui/dialog`, never a hand-rolled `fixed inset-0` backdrop.

## Server and client components

- **`app/page.tsx` and `app/layout.tsx` are server components.** Never put `"use client"` on a route file.
- Sections are server components by default. Add `"use client"` only on the smallest component that needs state, effects, event handlers, browser APIs, or `motion` hooks (`useReducedMotion`, `useScroll`, …). Name these files for what they do (`rotating-line.tsx`, `animated-counter.tsx`, `contact-form.tsx`).
- Server components pass static markup into client wrappers through `children` (e.g. a server section renders a client wrapper around static text).
- Content imports (`@/content/*`) happen in server components where possible. Pass plain serializable props to client components; never pass functions or component types across the boundary.

## Naming

| Thing             | Convention                               | Example                                      |
| ----------------- | ---------------------------------------- | -------------------------------------------- |
| Files and folders | kebab-case, no exceptions                | `section-heading.tsx`, `personal-projects/`  |
| Components        | PascalCase, matching the file name       | `SectionHeading` in `section-heading.tsx`    |
| Hooks             | `use-*.ts` file, `useX` export           | `use-active-section.ts` → `useActiveSection` |
| Constants         | SCREAMING_SNAKE_CASE, `as const`         | `SITE`, `SECTIONS`, `SOCIAL_LINKS`           |
| Types             | PascalCase; props are `<Component>Props` | `ProjectCardProps`, `SectionId`              |
| Variants          | `<component>Variants`                    | `buttonVariants`                             |
| Booleans          | `is` / `has` / `should` prefix           | `isOpen`, `hasFooter`                        |

Exports:

- `ui/` uses **named** exports, and also exports `…Variants` and `…Props`.
- `shared/`, `modules/` and `hooks/` use a **default** export for the component or hook, plus named exports for its `…Props` type and any constants.
- `lib/`, `content/` and `types/` use **named** exports only.
- Next route files use the default export that Next requires.

**Barrel files:** an `index.ts` only for a folder that acts as one unit with a public API (e.g. `components/modules/projects/visuals/index.ts` exporting the registry). Never put a barrel at the root of `ui/`, `shared/`, `modules/`, `lib/` or `hooks/`. Import from the file directly.

## TypeScript

- `tsconfig.json`: `strict: true`, `noUncheckedIndexedAccess: true`, `allowJs: false`. `make typecheck` must pass with zero errors.
- **Every source file is `.ts` or `.tsx`.** The only `.mjs` files are tool configs that need plain JavaScript to load (`eslint.config.mjs`, `postcss.config.mjs`, `commitlint.config.mjs`). `next.config.ts` is TypeScript.
- **Indexed access is checked.** `array[i]` and `record[key]` are `T | undefined`. Handle it with a guard (`if (!pos) return null;`), by naming the item you mean instead of `STOPS[0]` (`const ORIGIN = {...}`), or by typing the key as a union (`Record<ProjectVisualKey, ...>`). Never with `!` or `as`.
- `global.d.ts` references Next's static-image types, because `next-env.d.ts` is gitignored and only exists after a build. Don't delete it.
- Content types live in `types/content.ts` and are used to annotate the exports of the content file (`export const projects: Project[] = [...]`). Keep literal-union keys (`ProjectVisualKey`) so lookup tables stay exhaustive.
- **No `any`.** `@typescript-eslint/no-explicit-any` is an error and `eslint-disable` for it is not accepted. Use instead:
  - `unknown` plus narrowing for untrusted input (form data, `localStorage`, JSON);
  - generics for reusable helpers (`function pick<T>(…)`);
  - types inferred from data (`typeof SECTIONS[number]["id"]`) and `VariantProps<typeof x>`.
- **No type assertions** except `as const` (`@typescript-eslint/consistent-type-assertions`). No non-null `!`. Narrow with guards instead: `.filter((x): x is T => Boolean(x))`.
- `import type { … }` for type-only imports (lint-enforced).
- Props: `type XProps = …`. Extend native elements with `ComponentProps<"button">` and `Omit<…>` instead of re-declaring `onClick`, `type`, etc.
- Content files declare a type in `src/types/content.ts` and use `satisfies` so literals stay narrow:

```ts
// src/content/sections.ts
export const SECTIONS = [
  { id: "top", label: "Home", inNav: true },
  { id: "about", label: "About", inNav: true },
  // ...
] as const satisfies readonly SectionLink[];

export type SectionId = (typeof SECTIONS)[number]["id"];
```

## Content and config

- **All user-facing copy lives in `src/content/`, none of it inline in modules.** That includes section eyebrows, headings, intro paragraphs, button labels, form labels and placeholders, and captions, as well as the structured data (projects, personal projects, tech stack, journey, AI experience, architecture nodes, personality items, hero lines). One file per module, e.g. `content/about.ts` exports `ABOUT` with `eyebrow`, `title`, `paragraphs`, `quote`, `facts`, `principles`.
- **Site-wide config lives in `src/content/site.ts`**: name, title, description, URL, email, the résumé path (`/resume/Rohan_Karmacharya_Resume.pdf`) and its download name, and `SOCIAL_LINKS`.
- **The section list has one source, `src/content/sections.ts`.** The navbar, footer, command palette and active-section tracking all read it. Section `id`s are typed as `SectionId`.
- Components never hardcode copy, an email, URL, file path, count or list. Derive counts from data (`PROJECTS.length`).
- Accessibility strings (`aria-label`, `alt`) count as copy and live in `content/` too.
- Non-copy magic numbers (scroll offsets, timings) are named constants at the top of the file that uses them, or in `lib/` if shared.

## Styling

- Tailwind v4 is configured in CSS. All tokens live in `@theme` in `src/app/globals.css`. There is no `tailwind.config.*`; don't add one.
- Use semantic tokens: `bg-bg`, `bg-bg-soft`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `text-accent`, `text-accent-2`, `bg-accent-soft`, `text-accent-fg`. No raw hex values in components. Brand colors for social hovers live in `SOCIAL_LINKS`.
- Dark mode uses the `.dark` class on `<html>` (`@custom-variant dark`), which redefines the tokens. Theme logic lives only in `src/lib/theme.ts`.
- Variants use `cva` in `ui/`, and `cn` from `@/lib/utils/classnames` everywhere. When you add a custom `@theme` token name, add it to the `extendTailwindMerge` config in `classnames.ts` as well.
- Heading styles (`SECTION_TITLE_LG`, `SECTION_TITLE_MD`, …) live in `src/lib/styles/typography.ts`. Headings take their size from there, never ad hoc.
- `.glass-panel`, `.noise-overlay` and the aurora keyframes in `globals.css` are the only custom CSS classes. Prefer a `ui/` variant over a new global class.
- Motion variants and easing come from `src/lib/motion/variants.ts`. Infinite animations must respect `useReducedMotion()`, and those driven by JavaScript (motion `repeat: Infinity`, `requestAnimationFrame`) stop off screen through `useIsOnScreen`.
- No large `blur()` filters for decorative glows: use a radial gradient (`bg-radial-[ellipse_farthest-corner] from-accent/10 to-transparent to-70%`). A big blur, above all one that moves, is slow to repaint on older phones. Keep `backdrop-blur` on fixed bars at `md` or less.
- No opacity modifier on a background, border or text color whose token changes between themes (`bg-bg/90` with `bg`, `bg-soft`, `surface`, `fg`, `fg-muted`, `border`, `glass`, `accent-fg`). Tailwind writes it with `color-mix()` and a fallback baked from the light value, so Safari 15 shows the light color in dark mode (the scrolled navbar turned white on older iPhones). Use a see-through token defined per theme instead (`bg-bar`, `bg-surface-translucent`), or add one next to them in `globals.css`. Two exceptions, because the fallback is harmless there: accent tokens (both themes' accents are close), and shadow colors (`shadow-fg/10`; Tailwind runs every shadow color through `color-mix()` even with a token, and the worst case is a faint glow missing on Safari 15).
- Gradients use `bg-linear-to-*` and `bg-radial-[ellipse_farthest-corner]`, never `bg-gradient-to-*` or a bare `bg-radial`: those two compile to `in oklab` interpolation with no fallback, which Safari 15 drops, so the gradient (and any `bg-clip-text` text on it) disappears there.

## Tooling

- **ESLint** (flat config): `next/core-web-vitals` + `next/typescript`, plus:
  - `@typescript-eslint/no-explicit-any`: error
  - `@typescript-eslint/no-unused-vars` with `ignoreRestSiblings` (so `const { as, ...rest } = props` is allowed)
  - `@typescript-eslint/consistent-type-imports`, `consistent-type-assertions` (`as const` only), `no-non-null-assertion`
  - `import/order`: groups builtin → external → internal (`@/`) → sibling, a blank line between groups, alphabetized. An `import type` sits next to the other imports from the same module. `make lint-fix` sorts them.
  - `no-restricted-imports`: no `../`, plus the layer boundaries in the table above (ui, shared, each module, and lib/hooks/content/types). The per-module rule reads the folders under `components/modules/`, so a new module is covered automatically. Each layer block repeats the `../` ban, because a later block replaces an earlier one in flat config; keep that when you edit `eslint.config.mjs`.
- **Browser targets:** `browserslist` in `package.json` is Next's default lowered to Safari and iOS 15, because iPhones up to the 7 can't update past iOS 15 (and every iOS browser, Chrome and in-app ones included, uses that Safari engine). With Next's default (Safari 16.4), the client bundle ships syntax those phones can't parse, so the page never hydrates and stays blank. Don't remove it.
- **Prettier** with `prettier-plugin-tailwindcss` (class sorting). Double quotes, semicolons, 2-space indent, `printWidth` 110. Don't hand-format; run `make format`.
- **Commits and hooks**: husky + commitlint enforce the commit message rules, and a pre-push build. One logical change per commit. The owner makes the commits. See "Git workflow".

## Deliberate differences from SBR Success

SBR Success is the reference, but these parts of it were not carried over:

1. **Mixed file naming** (`PageHeader.tsx`, `statsCard.tsx`, `hybridToolTip.tsx` next to kebab-case files; `business_types.ts` next to `admin-routes-access.ts`). Here everything is kebab-case. Mixed casing breaks on case-insensitive filesystems and makes files hard to find.
2. **Parallel versions of one component** (`ui/button.tsx` and `ui/button/button-global.tsx` with a second variant map and hardcoded colors; `SectionHeader`, `SectionHead`, `HomeSection` and `SiteSection` as four section wrappers; `ui/slider.tsx` and `ui/slider/slider.tsx`). Here each pattern has exactly one component, extended with variants.
3. **Feature flags inside shared components** (`CommonModal`'s `isChatbot`). Shared components here know nothing about features.
4. **`any` in practice** (about 100 uses and 22 `eslint-disable` comments) despite strict mode. Here `no-explicit-any` is an error with no disables.
5. **No import ordering, ~400 `../` imports, no layer enforcement.** Here import order, alias-only imports and layer boundaries are linted.
6. **No formatter**, leading to mixed 2- and 4-space indentation and mixed semicolons. Here Prettier is used.
7. **Grab-bag `types/index.ts`** (850+ lines). Here types sit next to their data or component; `src/types/` only holds cross-cutting content types.
8. **Spacing tokens named `sm`, `md`, `lg`**, which collide with Tailwind's `max-w-*` / `w-*` names and need a documented workaround. Don't introduce custom tokens that reuse Tailwind's own names.
9. **Typography constants in `components/shared/`.** Here they live in `lib/styles/`, so `ui/` can use them without breaking the layer rule.
10. **Commented-out code and render-time `console.log`** in route files. Delete dead code; git keeps history.
11. **`framer-motion`** is used there; here it's `motion` (`motion/react`), the same library under its current package name.
