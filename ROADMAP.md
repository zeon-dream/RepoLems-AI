# Roadmap

RepoLens AI is pivoting to a **local-first Windows desktop application** (Tauri v2 + Next.js static frontend + Rust backend), while retaining the existing website as the public community and documentation site.

> **Priority target:** Pre-alpha Windows desktop MVP by **December 20, 2026** — pursued honestly without compromising security or claiming unfinished features work.

---

## Phase 1 — Static Web Foundation & Prep *(Current)*

- Clean Next.js `16.5.3` + React `19.3.1` + TypeScript + Tailwind CSS v4 + ESLint starter in project root.
- Public pre-alpha landing page (`/`) and project documentation.
- Configure `next.config.ts` for Tauri-compatible static export (`output: "export"`, `images: { unoptimized: true }`, remove incompatible `cacheComponents` and `partialPrefetching`).
- Verify `npm.cmd run lint`, `npm.cmd run build`, and confirm `out/` is generated.

## Phase 2 — Windows Desktop Prerequisites *(Paused — Waiting on Disk Space)*

- Free disk space on `C:` from `11.02 GB` to approximately **18–20 GB free**.
- Install **Microsoft C++ Build Tools** (Desktop development with C++ workload).
- Install **Rust** (`rustup`, `stable-x86_64-pc-windows-msvc`).
- Verify `rustc --version`, `cargo --version`, and `cl.exe` availability.
- Add minimal Tauri v2 dependencies (`@tauri-apps/cli`, `@tauri-apps/api`, `tauri-plugin-dialog`) after approval.
- Configure `src-tauri/` with strict Tauri v2 capabilities, `frontendDist: "../out"`, and low-RAM/low-disk Cargo dev settings (`jobs = 1`, trimmed debug info).

## Phase 3 — Safe Rust Analysis Core (Pre-Alpha MVP Backend)

- Implement strict path canonicalization and root-boundary validation (block `..\` traversal and escaping symlinks).
- Enforce read-only rules and hard-skip: `node_modules`, `.git`, `.next`, `dist`, `build`, `out`, `target`, binaries, lockfiles, `.env`, `.env.*`, key/cert files, and secrets.
- Never spawn shells or execute scripts from analysed repositories.
- Add Tauri commands with unit tests (`cargo test`) against a tiny safe JS/TS sample fixture:
  - `scan_repository(root)` — safe file discovery & tree metadata
  - `search_files(root, query, mode)` — filename and content search with line numbers & snippets
  - `read_file_snippet(root, rel_path)` — capped read-only text preview for source-grounded results
  - `extract_imports(root)` — basic JS/TS `import`, `export ... from`, and `require(...)` extraction (marking dynamic/unresolved imports as **Unknown**)

## Phase 4 — Desktop Workspace UI (Pre-Alpha MVP Target: Dec 20, 2026)

- Preserve `/` as the public docs/community page.
- Add client-side `/workspace` route using Tauri IPC (`invoke`) only inside the desktop shell:
  - Explicit native folder picker
  - Safe folder tree navigation
  - Filename and content search panel
  - Source snippet viewer with file path and line numbers
  - Basic import list with honest **Fact** / **Unknown** markers
- Verify sequentially: `cargo test` → `npm.cmd run lint` → `npm.cmd run build` → `npx.cmd tauri build` (or dev smoke test).

## Phase 5 — Dependency Visualization *(Next Priority After Core MVP Is Stable)*

- Compute in-memory forward and reverse import edges from extracted JS/TS imports.
- Render a lightweight dependency view (structured list + simple inline SVG before considering any heavy graph library) so it stays fast on 4 GB RAM.

## Phase 6 — Full Vision Features

- **First-Day Developer Guide** — deterministic onboarding summary from `package.json` scripts, entry points, and hubs with source references.
- **Evidence-First Q&A** — local-first structured answers citing files and lines, distinguishing **Fact** vs. **Inference** vs. **Unknown**.
- **Change Impact Explorer** — reverse-dependency tracing before making edits.
- Optional, explicit-consent AI phrasing layer (never required for core functionality).

## Non-Goals (For Now)

- No cloud uploads or hosted repository indexing
- No authentication, accounts, or external database
- No paid AI API requirement for core features
- No running/executing code or scripts from analysed repositories
- No multi-language parsing until JS/TS works reliably
