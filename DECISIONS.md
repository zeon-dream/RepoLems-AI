# Technical Decisions Log

A plain-language record of key decisions made for RepoLens AI, why they were chosen, and what tradeoffs they carry.

---

## ADR-001: Pivot Primary Product to Windows Desktop App (Tauri v2 + Rust)

- **Status:** Accepted *(installations paused until ~18–20 GB free on `C:`)*
- **Context:** A local-first codebase explorer needs safe, fast read-only access to folders on the user's computer without uploading source code or running a separate manual Node server.
- **Decision:** Build **RepoLens AI Desktop** for Windows using **Tauri v2**, our existing **Next.js static export frontend**, and a **Rust backend** in `src-tauri/`. Retain the existing `/` website as the public community and documentation site.
- **Why (beginner view):** Tauri reuses Windows' already-installed Edge WebView2 (`159.0.4402.55`) instead of bundling a whole extra Chrome browser (like Electron), keeping the desktop app much smaller and lighter on RAM. Rust handles filesystem access and parsing safely and quickly.
- **Tradeoff:** Requires installing Microsoft C++ Build Tools (MSVC) and Rust on the dev laptop, which demands ~7–11+ GB of disk space and careful low-RAM build settings (`CARGO_BUILD_JOBS=1`).

## ADR-002: Next.js Static Export Configuration (`output: "export"`)

- **Status:** Accepted
- **Context:** Tauri v2 loads static HTML/CSS/JS files from a local folder (`frontendDist: "../out"`). It does not run a Next.js Node server inside the desktop binary.
- **Decision:** Configure `next.config.ts` with `output: "export"` and `images: { unoptimized: true }`, and **remove** `cacheComponents: true` and `partialPrefetching: true`.
- **Why:** Verified in `node_modules/next/dist/docs/app/guides/static-exports.md` that Next.js 16 does not support `cacheComponents` or `partialPrefetching` with `output: "export"`. Keeping them would break the static export.
- **Tradeoff:** Server Actions, dynamic Route Handlers, cookies, middleware/proxy, ISR, and default `next/image` optimization are unavailable. All desktop data calls will go through Tauri IPC to Rust instead.

## ADR-003: TypeScript Strict Mode + Tailwind CSS v4 + Offline System Fonts

- **Status:** Accepted
- **Context:** Keep builds reliable, fast, offline-safe, and lightweight on a 4 GB RAM laptop without installing UI kits, icon packs, or animation libraries.
- **Decision:** Keep TypeScript `strict: true`, Tailwind CSS `4.3.3`, minimal inline SVGs, and offline-safe system sans/mono font stacks (replacing `next/font/google`, which previously timed out requesting `fonts.gstatic.com` during build).
- **Why:** Eliminates external network build failures, reduces bundle size, and keeps memory usage low.

## ADR-004: Use npm via `npm.cmd` on Windows

- **Status:** Accepted
- **Context:** Windows PowerShell blocks `npm.ps1` by default on this development machine.
- **Decision:** Use npm as the sole package manager, invoked as `npm.cmd` / `npx.cmd` in PowerShell.
- **Why:** Works safely without weakening Windows security/execution policy settings.

## ADR-005: Pause Toolchain Installs Until Free Disk Space Reaches ~18–20 GB

- **Status:** Accepted
- **Context:** The 2026-12-19 system audit showed only `11.02 GB` free on `C:` and `405 MB` free physical RAM (out of `4,011 MB`). Installing MSVC Build Tools (~4–6 GB) + Rust (~1–1.5 GB) + Cargo crates and Tauri `target/debug` builds (~2–4 GB+) risks filling `C:` completely.
- **Decision:** Complete safe frontend/config/doc preparation first and pause all Rust, MSVC, and Tauri installations until `C:` has ~18–20 GB free.
- **Why:** Prevents broken installations, disk exhaustion, and wasted time ahead of the December 20, 2026 MVP target.

## ADR-006: Strict Read-Only Local Security Model

- **Status:** Accepted
- **Context:** A desktop tool that reads arbitrary developer folders must never expose secrets, execute untrusted code, or modify user projects.
- **Decision:**
  - Never execute scripts or spawn shells for analysed repositories.
  - Require explicit native folder selection.
  - Canonicalize paths in Rust and block anything outside the chosen root folder.
  - Hard-skip `node_modules`, `.git`, `.next`, `dist`, `build`, `out`, `target`, binaries, `.env`, `.env.*`, key/cert files, and secrets.
  - Never upload source code or delete/overwrite user project files.
  - Restrict Tauri v2 capabilities to only the exact required commands/plugins.

## ADR-007: Local-First, No Required Paid AI, Pre-Alpha Honesty

- **Status:** Accepted
- **Context:** Beginners, students, and privacy-conscious developers need trustworthy tools without paid API keys or guesswork.
- **Decision:** Core MVP features (file discovery, navigation, search, import extraction, source previews) run 100% locally with zero paid AI APIs. Keep all unbuilt features clearly labeled as **Planned** and never fake working functionality.

## ADR-008: Keep Legacy Vite Config Backup Outside the Project

- **Status:** Accepted
- **Context:** Seven incomplete Vite configuration files (no source code) appeared in the root during initial setup.
- **Decision:** Preserve them safely in `..\RepoLens-AI-legacy-vite-backup\` outside `RepoLens-AI` so the project root stays single-framework and clean.
