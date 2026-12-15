# Rohan Karmacharya | Portfolio

My personal portfolio: a single-page site for a backend developer moving into applied AI engineering. It covers my work projects as case studies with animated diagrams, my tech stack, how I approach architecture, an LLM feature I built, my career journey, personal projects and a contact section.

Live site: https://rohankarmacharya.com.np/

## Tech stack

- **Framework:** Next.js 16 (App Router) with the React Compiler
- **UI:** React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4, configured in CSS (`src/app/globals.css`), with light and dark themes
- **Animation:** [`motion`](https://motion.dev/) (`motion/react`), with reduced-motion fallbacks
- **Icons:** `react-icons`
- **Tooling:** ESLint 9, Prettier (with the Tailwind plugin), husky and commitlint
- **Hosting:** Vercel

## Getting started

You need Node.js 22 and `make`. Every command runs through `make`, and the `Makefile` is the source of truth. Run `make` on its own to list the targets.

```bash
make install   # install dependencies from the lockfile (npm ci)
make dev       # start the dev server on http://localhost:3000
```

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `make build`        | Production build                                     |
| `make start`        | Serve the production build (run `make build` first)  |
| `make lint`         | ESLint                                               |
| `make lint-fix`     | ESLint with autofix                                  |
| `make typecheck`    | TypeScript, no emit                                  |
| `make format`       | Prettier, write changes                              |
| `make format-check` | Prettier, check only                                 |
| `make check`        | Lint, typecheck, format check and build, all at once |

A change is done only when `make check` passes.

### Environment variables

The contact form emails messages through [Resend](https://resend.com/). Copy `.env.example` to `.env.local` and fill it in:

| Variable             | Required | What it is                                                                                        |
| -------------------- | -------- | ------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | Yes      | Resend API key with sending access                                                                |
| `CONTACT_TO_EMAIL`   | Yes      | Inbox that receives messages. With Resend's test sender, it must be your Resend account email     |
| `CONTACT_FROM_EMAIL` | No       | Sender address (address only) on a domain verified in Resend. Defaults to `onboarding@resend.dev` |

The form is rate limited (3 messages per visitor every 10 minutes, 50 a day in total) with Upstash Redis:

| Variable                                                   | Required    | What it is                                                                 |
| ---------------------------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN`                  | Recommended | Set automatically when you add Upstash for Redis from Vercel's Storage tab |
| or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` | Recommended | The same credentials, as shown in the Upstash console                      |

Without the Resend keys, the rest of the site works and the form shows an error asking people to email directly. Without the Upstash keys, the form still sends, just without rate limiting. On Vercel, add the same keys under Project Settings, Environment Variables.

## Project structure

```text
src/
  app/                  # routes: layout, page, Open Graph image, global styles
  components/
    shared/             # pieces used across sections (Section, VisualFrame, motion helpers)
    modules/            # one folder per page section
      site/             # navbar, footer, command palette, scroll progress, theme toggle
      hero/  about/  projects/  tech-stack/  architecture/  ai-experience/
      journey/  personal-projects/  personality/  contact/
  content/              # all portfolio content (projects, tech stack, journey, ...) and the section list
  hooks/                # reusable React hooks
  lib/                  # helpers (cn) and shared motion variants
  types/                # content types
public/
  resume/               # résumé PDF
```

All copy and data live in `src/content/`, so updating a project, a tech stack item or a journey step means editing data, not components. Imports always go through the `@/` alias.

## Features

- Rotating hero lines, floating tech tags and an ambient aurora background
- Project case studies in a modal, each with its own looping SVG diagram
- Tech stack in three tiers: daily drivers, applied AI and familiar with
- Command palette (`Ctrl+K` or `Cmd+K`) for jumping between sections
- Light and dark themes, a scroll progress bar and keyboard-friendly navigation
- Contact form that sends through a server action and Resend, with server-side validation, a honeypot spam trap and rate limiting

## Contributing conventions

The full conventions (folder layers, naming, TypeScript rules, styling tokens and writing style) are in [CLAUDE.md](CLAUDE.md). In short:

- TypeScript only, with no `any` and no type assertions except `as const`
- American English and no em dashes
- Commit messages are one lowercase line in the `type(scope): subject` form. The `commit-msg` hook checks them with commitlint, and the `pre-push` hook runs `make check`.

## Deployment

The site deploys on Vercel. Every push gets a preview deployment, and merges to `main` go to production.
