# Handoff Notes — PaperTrail AI

*Last updated: 2026-12-21 — Phase 1.5 merged into main*

---

## Current state

Phase 1 (Engineering Foundation) and Phase 1.5 (Security Upgrade) are both complete and merged.

The security upgrade is on `main` at commit `6596ed8`. Phase 1 application changes (rate limiting, health warnings) remain as uncommitted modifications on `main`.

**All acceptance criteria met on `main` (post-merge):**
- `npm run test:rules` — 13/13 pass
- `npm run test:backend` — 6/6 pass
- `npx tsc --noEmit` — 0 errors
- `npm run build` — succeeds with no security advisory (▲ Next.js 16.5.3)
- `npm audit` — 0 vulnerabilities
- `ƒ Proxy (Middleware)` present in build output

---

## Phase 1.5 — Security upgrade details

### Vulnerability summary

Seven CVEs were patched, all affecting Next.js 16.0.0–16.4.4:

| Advisory | Severity | Description |
|---|---|---|
| GHSA-mfr8-8qww-v76h | Moderate | Information disclosure via `use cache` + `unstable_cache()` |
| GHSA-vc7v-qv4w-wrv8 | Moderate | Cache leak in nested `use cache` functions |
| GHSA-7qx7-33qx-rqx2 | Moderate | SVG rejection bypass in image optimisation |
| GHSA-f3mh-rxg3-f5g2 | Moderate | HttpOnly cookie exposure on Edge runtime routes |
| GHSA-pc58-hwjq-p385 | Moderate | Cross-client response injection in self-hosted apps |
| GHSA-rhh4-g77r-r9qj | Moderate | Cache poisoning via `use cache` with binary arguments |
| GHSA-vvgp-ww4w-46vf | Moderate | Cache poisoning via placeholder route params |
| GHSA-rfgr-cjwv-66j6 | Moderate | semver ReDoS in range parsing |

### Package changes

| Package | Before | After | Reason |
|---|---|---|---|
| `next` | 16.4.3 | 16.5.3 | Patches all 7 Next.js CVEs |
| `@next/env` | 16.4.3 | 16.5.3 | Next.js internal |
| `@next/swc-win32-x64-msvc` | 16.4.3 | 16.5.3 | Next.js SWC compiler binary |
| `@swc/helpers` | 0.5.23 | 0.5.24 | Next.js SWC helper runtime |
| `semver` | 7.8.5 | 7.8.6 | Patches ReDoS CVE GHSA-rfgr-cjwv-66j6 |
| `sharp` | 0.35.5 | 0.35.6 | Accompanies image optimisation security fix |
| `@img/sharp-win32-x64` | 0.35.5 | 0.35.6 | sharp native binary |
| `@img/sharp-libvips-*` (10 pkgs) | 1.3.4 | 1.3.5 | libvips native libraries for sharp |
| `@next/safe-image-optimization` | — | 0.0.5 | **New**: safe image handler for GHSA-7qx7-33qx-rqx2 |
| `@next/safe-image-optimization-win32-x64-msvc` | — | 0.0.5 | **New**: platform binary for the above |

**`package.json` was not modified.** The existing `^16.4.3` range covers 16.5.3. Only `package-lock.json` changed.

### What was NOT changed

- `proxy.ts` — preserved as-is with named `proxy` export (correct for Next.js 16)
- All application routes — unchanged
- All UI components — unchanged
- All lib files — unchanged
- No secrets or env vars touched

### Merge record

- Upgrade commit: `baf7881` (Upgrade Next.js 16.4.3 → 16.5.3)
- Merge commit: `6596ed8` (Merge security/nextjs-upgrade)
- Worktree `../papertrail-security`: deleted
- Branch `security/nextjs-upgrade`: deleted

---

## Phase 1 changes still uncommitted on main

The following Phase 1 files are modified but not committed on `main`:

| File | Change |
|---|---|
| `app/api/mark/route.ts` | In-process rate limiter (20 req/60 s per IP) |
| `app/api/health/route.ts` | Config warnings in response + console.error |

Additionally, the following are untracked:
- `docs/ENGINEERING_AUDIT.md`
- `docs/HANDOFF.md`
- `DEMO.md`

These should be committed to `main` before or alongside merging the security upgrade.

---

## To run locally

```bash
npm install
# Add at minimum ANTHROPIC_API_KEY or OPENROUTER_API_KEY to .env.local for AI mode
npm run dev
```

Without any AI key the app starts in demo mode (banner displayed in nav).

## To run tests

```bash
npm run test:rules    # 13 unit tests for marking rules
npm run test:backend  # 6 unit tests for validation helpers
npx tsc --noEmit      # type check
npm run build         # production build — no security warning on 16.5.3
npm audit             # 0 vulnerabilities on security/nextjs-upgrade
```

---

## To set up Supabase (not yet done)

1. Create a project at supabase.com
2. In the SQL editor, run the full contents of `supabase/schema.sql`
   - Note: line 19 (`ALTER TABLE ... ADD COLUMN user_id`) is a no-op on a fresh install and can be omitted
3. Enable Google as an OAuth provider in Authentication → Providers
4. Add `https://<your-domain>/auth/callback` as an allowed redirect URL
5. Copy the following into `.env.local`:
   ```
   SUPABASE_URL=https://<project-ref>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<service-role-jwt>
   SUPABASE_ANON_KEY=<anon-public-jwt>
   ```

---

## Phases completed

| Phase | Status | Date |
|---|---|---|
| Phase 0 — Audit | ✅ Complete | 2026-12-21 |
| Phase 1 — Foundation | ✅ Complete (uncommitted) | 2026-12-21 |
| Phase 1.5 — Security upgrade | ✅ Merged into main | 2026-12-21 |
| Phase 2 — AI verification | Not started | — |
| Phase 3 — Supabase | Not started | — |
| Phase 4 — Student workflow | Not started | — |
| Phase 5 — Teacher review | Not started | — |
| Phase 6 — QA | Not started | — |
| Phase 7 — Deployment | Not started | — |

---

## Outstanding issues

| # | Description | Severity | Status |
|---|---|---|---|
| 1 | ~~proxy.ts not loaded as middleware~~ | ~~Medium~~ | Retracted — correct for Next.js 16 |
| 2 | Duplicate ALTER TABLE in schema.sql (line 19) | Low | Open |
| 3 | ~~Model IDs unverifiable~~ | ~~Low~~ | Retracted — confirmed valid |
| 4 | ~~Next.js 16.4.3 security vulnerability~~ | ~~Medium~~ | ✅ Merged — Next.js 16.5.3 on main |
| 5 | No teacher review UI | High | Phase 5 |
| 6 | In-process rate limiter does not protect across cold starts | Low | Phase 7 (Vercel Firewall) |
| 7 | No Playwright E2E tests | Medium | Phase 6 |
| 8 | Phase 1 changes uncommitted on main | Low | Needs commit before Phase 2 |
