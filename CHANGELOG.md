# Changelog

## 1.5.0

JAKIM has redrawn its zones. It now has 69 and reused old codes for different places, so 1.4.0 returns another area's times for much of Sarawak and Selangor.

### Changed

- **These codes now mean a different or smaller area. Check any you have saved:** `SGR01`–`SGR03`, `SWK01`–`SWK09`, `NGS02` (Seremban and Port Dickson are now `NGS03`) and `PHG02` (Rompin is now `PHG07`). For example, Kuching was `SWK08` and is now `SWK12`; `SWK08` is now Sibu and Mukah.
- Zone labels follow JAKIM's current names.

### Added

- New zones, which 1.4.0 rejected as invalid: `KTN02`, `NGS03`, `PHG07`, `SGR04`–`SGR09` and `SWK10`–`SWK12`.

### Removed

- `KTN03`. JAKIM has no data for it; its area is now `KTN02`.

## 1.4.0

### Fixed

- Fallback API (waktusolat.me) now works. It previously crashed on a missing method, so every primary outage ended in `Server error. Sila cuba lagi.`
- Fallback responses for `week`, `month` and `year` now return every day instead of only today.
- Fallback "today" is matched against the fallback server's own date instead of the UTC date, which was wrong between 00:00 and 08:00 Malaysia time.
- Fallback dates now use E-Solat's Malay month abbreviations (`25-Okt-2026`, not `25-Oct-2026`).
- Fallback `serverTime` is now `YYYY-MM-DD HH:mm:ss` (24-hour), matching E-Solat.
- Fallback `dhuha` is now derived from syuruk instead of hardcoded to `07:30:00`.
- E-Solat responses with a non-`OK!` status (e.g. `NO_RECORD!`, sent with HTTP 200) now trigger the fallback instead of being returned as success.
- A missing or non-string zone now throws `Invalid zone: …` instead of a `TypeError`.
- `package.json` `main` pointed at a non-existent file.

### Changed

- Requires Node.js 18 or newer (uses the global `fetch`, which Node 16 does not have).
- Requests time out after 10 seconds so a hanging server falls through to the retry and fallback.
- The final `Server error` now carries the underlying failure as `error.cause`.

### Internal

- Upgraded Vitest 5 and esbuild 0.28; removed the unused `axios` dev dependency.
- Merged the date helpers into `src/utils/format.js`; coverage now includes `src/utils`.
- Fixed the publish workflow (non-existent `npm run coverage` script, missing changelog, Node version).
- Publishing now uses npm trusted publishing (OIDC) with provenance instead of an `NPM_TOKEN` secret.
- Added npm version, downloads, size, Node and license badges to the README.
