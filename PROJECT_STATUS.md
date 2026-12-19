# Project Status

**Project:** RepoLens AI  
**Primary Direction:** Local-first Windows desktop developer app (Tauri v2 + Next.js static export + Rust backend)  
**Secondary Surface:** Existing website retained as public community & documentation site  
**Stage:** Pre-Alpha / Early Prototype (Static-Export Preparation)  
**Desktop MVP Target:** December 20, 2026 *(priority target; safety and honesty take precedence)*  
**Last Updated:** 2026-12-19

---

## Summary

The Next.js `16.5.3` frontend is configured for **Tauri-compatible static export** (`output: "export"`, `images: { unoptimized: true }`, with `cacheComponents` and `partialPrefetching` removed). **No Tauri shell, Rust backend, or code-analysis features exist yet.** Desktop toolchain installations are paused until free space on `C:` reaches ~18–20 GB.

## What Currently Works

- Clean Next.js `16.5.3` + React `19.3.1` + TypeScript `^5` + Tailwind CSS `4.3.3` project in `RepoLens-AI` root.
- Static-export configuration in `next.config.ts` producing a static `out/` directory (no Next.js server required at runtime).
- Offline-safe system font stacks in `src/app/layout.tsx` and `src/app/globals.css`.
- Responsive public landing page (`src/app/page.tsx`) with honest `PRE-ALPHA / EARLY PROTOTYPE` labeling.
- ESLint (`npm.cmd run lint`) and static-export build (`npm.cmd run build`).
- Updated project docs: `README.md`, `PROJECT_STATUS.md`, `ROADMAP.md`, `TASKS.md`, `DECISIONS.md`.

## Desktop Prerequisites Audit (2026-12-19)

| Requirement | Status | Observed Value / Note |
| --- | --- | --- |
| OS & Architecture | Ready | Windows 10 Home Single Language, 64-bit (`10.0.19045`) |
| Node.js | Ready | `v22.23.5` |
| npm | Ready | `10.9.9` (run via `npm.cmd`) |
| Git | Ready | `2.56.1.windows.2` (not initialized in project) |
| Edge WebView2 Runtime | Ready | `159.0.4402.55` |
| **Rust / Cargo / Rustup** | **Missing (Paused)** | Not installed; `.cargo\bin` absent |
| **Microsoft C++ Build Tools / MSVC** | **Missing (Paused)** | `cl.exe` and `vswhere.exe` absent |
| **Tauri CLI / API / Plugins** | **Not Installed (Paused)** | Waiting for disk space & toolchain |
| **Disk Space (`C:`)** | **Blocker** | **`11.02 GB` free** / `107.57 GB` used (target: **18–20 GB free**) |
| **Physical RAM** | **Constraint** | `4,011 MB` total (**`405 MB` free** during audit; `8,185 MB` commit free) |

## What Is Planned (Not Yet Implemented)

- [ ] Install Microsoft C++ Build Tools (MSVC) and Rust (`stable-x86_64-pc-windows-msvc`) once `C:` has ~18–20 GB free.
- [ ] Add Tauri v2 (`@tauri-apps/cli`, `@tauri-apps/api`, `tauri-plugin-dialog`) and initialize `src-tauri/` with strict capabilities.
- [ ] Rust read-only backend: `scan_repository`, `search_files`, `read_file_snippet`, `extract_imports`.
- [ ] Client-side `/workspace` desktop UI connecting to Rust commands via Tauri IPC.
- [ ] Simple dependency visualization (next priority after core MVP features stabilize).
- [ ] Full First-Day Developer Guide, Evidence-First Q&A, and Change Impact Explorer.

## Known Limitations & Risks

- **No desktop `.exe` or analysis engine yet:** Currently only the static Next.js frontend exists.
- **Disk space blocker:** `11.02 GB` free on `C:` is too tight for MSVC Build Tools (~4–6 GB) + Rust (~1–1.5 GB) + Cargo crates and Tauri `target/debug` builds (~2–4 GB+).
- **4 GB RAM constraint:** Builds must run sequentially (`lint`, then `build`, and later `CARGO_BUILD_JOBS=1`) with extra apps closed.
- **Static export tradeoff:** `cacheComponents`, `partialPrefetching`, Server Actions, dynamic Route Handlers, cookies, and default `next/image` optimization are unsupported with `output: "export"`.
- **Windows PowerShell policy:** Use `npm.cmd` and `npx.cmd` instead of `npm` / `npx`.
- **No Git repository initialized yet.**

## Legacy Note

Seven incomplete Vite configuration files (no source code) from initial setup remain safely backed up outside this project at `..\RepoLens-AI-legacy-vite-backup\`.
