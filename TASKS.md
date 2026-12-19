# Tasks

Prioritized checklist for RepoLens AI Desktop (pre-alpha MVP target: **December 20, 2026**).

---

## Completed — Foundation & Static Export Prep

- [x] Inspect environment (Windows 10 64-bit, Node `v22.23.5`, npm `10.9.9` via `npm.cmd`, Git `2.56.1.windows.2`, WebView2 `159.0.4402.55`).
- [x] Scaffold official Next.js `16.5.3` starter in project root and back up legacy Vite files outside the project.
- [x] Build honest `PRE-ALPHA / EARLY PROTOTYPE` landing page (`/`) and initial 5 documentation files.
- [x] Audit desktop build prerequisites (confirmed Rust/Cargo & MSVC missing; `C:` has `11.02 GB` free; `4 GB` RAM with `405 MB` free during audit).
- [x] Update documentation to reflect Tauri v2 + Next.js static export + Rust backend direction.
- [x] Update `next.config.ts` with `output: "export"`, `images: { unoptimized: true }`, and remove `cacheComponents` and `partialPrefetching`.
- [ ] Verify static export with sequential `npm.cmd run lint` and `npm.cmd run build` (confirm `out/` is produced).

## Blocker / User Action Required (Before Desktop Installations)

- [ ] Free disk space on `C:` to approximately **18–20 GB free** (currently `11.02 GB`).
- [ ] Close heavy apps/tabs before toolchain install and Rust compilation (4 GB RAM).
- [ ] Approve installation of **Microsoft C++ Build Tools** (Desktop development with C++).
- [ ] Approve installation of **Rust** (`rustup`, `stable-x86_64-pc-windows-msvc`).
- [ ] Verify `rustc --version`, `cargo --version`, and `cl.exe`.

## High Priority — Desktop MVP Setup (After Toolchain Verified)

- [ ] Approve and install minimal Tauri v2 packages (`@tauri-apps/cli`, `@tauri-apps/api`, `tauri-plugin-dialog`).
- [ ] Initialize `src-tauri/` configured with `frontendDist: "../out"`, `devUrl: "http://localhost:3000"`, `beforeDevCommand: "npm.cmd run dev"`, `beforeBuildCommand: "npm.cmd run build"`.
- [ ] Configure strict Tauri v2 capabilities (explicit dialog + required commands only; no shell/unrestricted fs).
- [ ] Configure low-RAM/low-disk Cargo dev settings (`CARGO_BUILD_JOBS=1`, reduced debug symbols).

## High Priority — Rust Read-Only Backend & Tests

- [ ] Create tiny safe JS/TS sample fixture project for predictable testing.
- [ ] Implement root path canonicalization and strict read-only boundary checks.
- [ ] Implement hard-skip filter (`node_modules`, `.git`, `.next`, `dist`, `build`, `out`, `target`, binaries, `.env*`, secrets).
- [ ] Implement `scan_repository`, `search_files`, `read_file_snippet`, and `extract_imports`.
- [ ] Write and run `cargo test` covering traversal prevention, secret skipping, search line numbers, and import/unknown handling.

## High Priority — Desktop Workspace UI (`/workspace`)

- [ ] Build client-side `/workspace` route preserving `/` as the public docs/community page.
- [ ] Add explicit native folder picker button (using Tauri dialog plugin).
- [ ] Add folder tree navigation, filename/content search, source snippet viewer, and basic import list with file/line references.
- [ ] Run sequential verification: `cargo test` → `npm.cmd run lint` → `npm.cmd run build` → `npx.cmd tauri build` (or dev smoke test).

## Next Priority (After Core MVP Is Stable)

- [ ] Add simple dependency visualization (structured list + lightweight inline SVG).
- [ ] Build deterministic First-Day Developer Guide, local Evidence-First Q&A, and Change Impact Explorer.
- [ ] Decide when to initialize local Git and prepare public contribution guidelines.
