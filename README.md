# RepoLens AI

> **Understand any codebase. See how it works. Know what to do next.**

> **Status: Pre-Alpha / Early Prototype**
> The primary direction of RepoLens AI is a **local-first Windows desktop developer application** built with **Tauri v2**, our existing **Next.js static frontend**, and a **Rust backend** for safe read-only repository analysis. The existing landing page is retained as the public community and documentation site.
>
> Desktop packaging, Rust analysis commands, repository scanning, search, import extraction, dependency maps, Q&A, and change-impact analysis are **not implemented yet**.

---

## Vision & Product Direction

- **Primary Product — RepoLens AI Desktop (Windows):** A lightweight, local-first desktop app using Windows' built-in Edge WebView2 runtime, a static Next.js/React interface, and a safe Rust backend. No cloud uploads, no database, and no required paid AI API key.
- **Public Site — Existing Website (`/`):** Kept as the documentation, vision, and community overview page.

### Priority Target

- **Pre-alpha Windows desktop MVP target:** December 20, 2026 *(priority goal — never at the expense of safety, truthfulness, or pretending unfinished features work).*
- **First desktop MVP scope:**
  1. Explicit user-selected JS/TS project folder picker
  2. Safe read-only file discovery (skipping secrets, dependencies, build outputs, and binaries)
  3. Folder navigation & source-grounded file preview
  4. Filename and line-level content search
  5. Basic JS/TS import extraction (with honest **Unknown** markers for unresolved/dynamic imports)
  6. *Next priority once core is stable:* simple dependency visualization

## The Problem

Opening an unfamiliar repository often feels overwhelming:

- Folder trees rarely show where execution starts or which files actually matter.
- Documentation can be missing, incomplete, or out of date.
- Guessing which files are affected by a change risks breaking hidden dependencies.
- Generic AI summaries can sound confident while inventing behavior that is not in the code.

## Long-Term Planned Features

All five product features remain **planned — not yet built**:

1. **Codebase Navigator** — Browse files, entry points, and module roles in a clear, searchable structure.
2. **Architecture Map** — Inspect how modules import and depend on one another visually.
3. **First-Day Developer Guide** — Generate a practical starting checklist covering setup scripts, key files, and safe first places to read.
4. **Evidence-First Q&A** — Ask questions backed by source references, separating facts from inferences and stating unknowns plainly.
5. **Change Impact Explorer** — Trace which downstream files, modules, or tests may be affected before editing a file.

## Planned Security Guarantees (Desktop Backend)

- Never execute scripts, hooks, or binaries from analysed repositories.
- Request explicit folder selection via a native dialog.
- Canonicalize every file path and enforce read-only access restricted strictly inside the chosen root folder.
- Hard-skip `node_modules`, `.git`, `.next`, `dist`, `build`, `out`, `target`, binaries, `.env`, `.env.*`, key/certificate files, and other secrets.
- Do not upload source code anywhere.
- Never delete or overwrite analysed project files.

## Tech Stack (Current + Planned Desktop)

- **Frontend (installed):** Next.js `16.5.3` (App Router, `output: "export"`), React `19.3.1`, Tailwind CSS `4.3.3`, TypeScript `^5`, ESLint `^10`
- **Desktop Shell (planned, paused):** Tauri v2 (`@tauri-apps/cli`, `@tauri-apps/api`, `tauri-plugin-dialog`) using Edge WebView2 (`159.0.4402.55` already installed)
- **Local Analysis Backend (planned, paused):** Rust (`stable-x86_64-pc-windows-msvc`) inside `src-tauri/`
- **Package Manager:** npm (`10.9.9` via `npm.cmd` on Windows PowerShell)

## Local Setup (Frontend Only — Current Stage)

> **Installations paused:** Rust, Microsoft C++ Build Tools (MSVC), and Tauri packages are **intentionally paused** until ~18–20 GB of free space is available on `C:` (currently `11.02 GB` free).

```bash
# Start the local development server
npm.cmd run dev

# Run ESLint code quality checks
npm.cmd run lint

# Build the static export into out/
npm.cmd run build
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy (`npm.ps1 cannot be loaded`), use `npm.cmd` instead. No Windows security settings need to be changed.

### Low-RAM & Disk Tip (4 GB RAM Laptop)

- Run `npm.cmd run lint` and `npm.cmd run build` **sequentially**, never side by side.
- Close heavy browser tabs and apps during builds (Rust builds later will also use `CARGO_BUILD_JOBS=1`).

## Documentation Index

- [PROJECT_STATUS.md](./PROJECT_STATUS.md) — truthful snapshot of what works, prerequisites, and blockers
- [ROADMAP.md](./ROADMAP.md) — phased plan toward the Windows desktop MVP and beyond
- [TASKS.md](./TASKS.md) — prioritized development checklist
- [DECISIONS.md](./DECISIONS.md) — technical decisions and why they were made
- [AGENTS.md](./AGENTS.md) — Next.js 16 guidance generated by Next.js

## Contributing & Feedback Direction

Public repository links and a contribution guide will be added when the project is ready to publish. Feedback from students, beginners, open-source contributors, and onboarding developers is especially welcome around repository navigation pain points, clear evidence citations, and small JS/TS test fixtures.
