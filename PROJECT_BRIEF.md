# Project Brief: amen-generator

> Written as a standalone briefing document for an AI assistant that does **not** have
> repo access. It describes the full current state of the project as of git commit
> `e40ed72` on branch `frontend-revamp` (branched from `main` @ `d69d2cb`, pushed to
> `origin`). If asked to modify this project, treat the "Contract" section below as
> load-bearing — breaking those exact names breaks document generation.

## 1. What this project is

`amen-generator` ("Amen" = short for **Amandemen**, not the prayer word) is a small
internal tool that generates Indonesian contract-amendment ("Amandemen Kontrak")
Word documents. A user fills out a form describing a time-extension amendment
("Amandemen Waktu") to an existing contract/SPB, and the app renders that data into
4 pre-built `.docx` templates via `docxtemplater`, then bundles them into a
downloadable ZIP.

All UI copy and generated documents are in **Bahasa Indonesia**. There is a second
document type, "Amandemen Biaya / Lingkup" (cost/scope amendment), which is a
**non-functional placeholder** — disabled UI card, no backend route, "Coming Soon".

## 2. Tech stack

- **Backend**: Node.js + Express 4 (CommonJS, `require`/`module.exports` — do NOT add
  `"type": "module"` to root `package.json`, it would break `server.js` /
  `waktuController.js`).
- **Document generation**: `docxtemplater` + `pizzip` (template placeholder
  substitution inside `.docx` XML), `pizzip` again to bundle the outputs into a ZIP.
  `archiver`, `docx`, `docx-merger`, `docx-templates` are also listed as dependencies
  but are **not currently used** by the active code path (leftover/unused deps).
- **Frontend**: React 18 + Vite 5 + Tailwind CSS 3, `react-router-dom` v6 (client-side
  routing, 2 routes), `lucide-react` for icons. Plain JS/JSX — **no TypeScript**.
- **No test suite** exists anywhere in the project.
- **No `.env` / secrets** — nothing environment-configurable at present; `PORT` is a
  hardcoded `3000` in `server.js`.
- Dev machine: Windows, Node v24.17.0 confirmed working.

## 3. Repository layout

```
amen-generator/
├─ server.js                     Express entrypoint (port 3000)
├─ waktuController.js            All doc-generation logic (single controller file)
├─ package.json                  Root package.json — owns BOTH backend and frontend deps/scripts
├─ .gitignore                    node_modules/, frontend/dist/ (added this revamp; see §8 caveat)
├─ templates/amandemen_waktu/    The 4 source .docx templates (binary, not inspected as XML - see §6)
│  ├─ amandemen_waktu.docx       "Pokok" (main) amendment document
│  ├─ b_waktu.docx               Lampiran B (technical spec) - only bundled if user checks a box
│  ├─ c_waktu.docx               Lampiran C (payment terms / scope changes)
│  └─ d_waktu.docx               Lampiran D (time schedule)
└─ frontend/                     Vite React app (built to frontend/dist, served by Express)
   ├─ index.html                 Vite entry (Google Fonts links: Urbanist + Open Sans)
   ├─ vite.config.js             root explicitly resolved via import.meta.url (see §9 gotcha)
   ├─ tailwind.config.js         same explicit-path pattern; brand color tokens
   ├─ postcss.config.mjs         (named .mjs, not .js - see §9)
   └─ src/
      ├─ main.jsx                ReactDOM root + BrowserRouter
      ├─ App.jsx                 Routes: "/" -> Home, "/amandemen-waktu" -> AmandemenWaktu
      ├─ index.css               @tailwind directives + base font-family rules
      ├─ components/
      │  ├─ Navbar.jsx           Sticky top nav (brand only)
      │  ├─ Footer.jsx           Static footer
      │  ├─ MenuCard.jsx         Home page card (active=Link, disabled=inline "Coming Soon" note)
      │  ├─ SummaryBar.jsx       Sticky bar: back-to-menu, judul pekerjaan, dummy-fill + reset buttons
      │  ├─ StepDock.jsx         Horizontal step navigator + "Step N of 6" progress bar
      │  ├─ StepPanel.jsx        Colored-left-border card wrapper for a step's fields
      │  ├─ BeritaAcaraRow.jsx   One dynamic "Berita Acara" row (add/remove)
      │  └─ RiwayatRow.jsx       One dynamic "riwayat amandemen" (amendment history) row
      ├─ pages/
      │  ├─ Home.jsx             Landing page: hero + feature list + 2 menu cards
      │  └─ AmandemenWaktu.jsx   THE main page - 6-step wizard, ~800 lines, all form state lives here
      ├─ data/
      │  └─ dummyData.js         "Pake Data Dummy" button payload + default Lampiran-C checklist text
      └─ hooks/
         └─ useDraftAutosave.js  Debounced localStorage save/load/clear (generic, key-agnostic)
```

`views/` and root `index.html` (the old plain-Bootstrap pages) were **deleted** this
revamp — do not resurrect references to them.

## 4. How to run it

```
npm install
npm run dev      # nodemon (Express :3000) + vite dev server (:5173), concurrently
npm run build    # vite build -> frontend/dist
npm start        # runs `npm run build` then `node server.js` (serves built app on :3000)
npm run preview  # vite preview, if you just want to eyeball the built bundle without Express
```

In dev mode, the Vite dev server (`:5173`) proxies `POST /generate-docx` and
`/generate-docx-waktu` to Express on `:3000` (configured in `frontend/vite.config.js`
`server.proxy`), so the form works identically whether you browse `:5173` (hot
reload) or `:3000` (built bundle via Express).

## 5. Request flow / architecture

1. Browser loads `/` or `/amandemen-waktu` → Express's `express.static` serves
   `frontend/dist` if the path matches a built asset; otherwise a catch-all
   `app.get('*', ...)` in `server.js` serves `frontend/dist/index.html` (SPA
   fallback) and `react-router-dom` takes over client-side routing.
2. `AmandemenWaktu.jsx` renders a **single real `<form>`** (`action="/generate-docx"
   method="POST"`) that spans all 6 wizard steps. Steps not currently active are
   hidden via a Tailwind `hidden` class (`display:none`), **not unmounted** — so all
   their input values are still part of the DOM and still get submitted, but
   `display:none` fields are excluded from the browser's native constraint
   validation while hidden (see §8, known gap).
3. Submission is a **native browser form POST**, not a `fetch()`/AJAX call. This was
   a deliberate choice: the response is a binary ZIP with
   `Content-Disposition: attachment`, and a plain form POST already triggers a
   download without navigating away — doing this via `fetch`+`Blob` would require
   switching wire formats (multipart vs urlencoded) for no benefit. This means:
   there is **no in-app loading spinner or success/error confirmation** after
   clicking Generate — the browser just silently downloads (or shows its native
   validation UI if a visible required field is empty).
4. `POST /generate-docx` (and the identical alias `/generate-docx-waktu`) →
   `waktuController.generateDocxWaktu(req, res)`:
   - Reads `req.body` (parsed by `express.urlencoded({ extended: true })` — this is
     why field names use the `name[]` array-bracket convention: `qs`, used internally
     by Express's urlencoded parser in extended mode, collects repeated
     `foo[]=a&foo[]=b` into a real array).
   - Builds a `formData` object (see §6 for every key).
   - Renders each of the 4 template `.docx` files independently via
     `docxtemplater` (`new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true
     }).render(formData)`), Lampiran B only if
     `req.body.amandemen_lingkup_opt === 'ya'` (checkbox).
   - Bundles the rendered buffers into one ZIP (`PizZip`), named entries
     `01_Pokok_Amandemen_Waktu.docx`, `02_Lampiran_B_Spesifikasi_Teknis.docx`
     (conditional), `03_Lampiran_C_Perubahan_Lingkup.docx`,
     `04_Lampiran_D_Time_Schedule.docx`.
   - Responds `Content-Type: application/zip`,
     `Content-Disposition: attachment; filename=Bundel_Amandemen_Waktu.zip`.
   - On any error: `catch` block logs and responds `500` with a plain Indonesian
     error string (no structured error body).

## 6. THE CONTRACT — every form field name, end to end

This is the part that must not break silently. The frontend's `<input>`/`<select>`/
`<textarea>` `name` attributes are the wire format; `waktuController.js` reads them
straight off `req.body` by these exact names (case-sensitive).

### 6a. Scalar fields

All live in one React state object `fields` in `AmandemenWaktu.jsx` (`useState`,
initial values shown), one `handleFieldChange(name, value)` setter used by nearly
all of them.

| Field name (`name=` / `req.body` key) | Type | Default | Notes |
|---|---|---|---|
| `amandemen_lingkup_opt` | checkbox | unchecked | `value="ya"`; **omitted entirely from submission when unchecked** (native checkbox behavior) |
| `AMANDEMEN_QTT` | select | `''` | `'AMANDEMEN I'`..`'AMANDEMEN V'`; changing this drives `Lampiran_B/C/D` and `riwayatRows` (see §7) |
| `JUDUL_PEKERJAAN` | text | `''` | |
| `NO_SPB` | text | `''` | |
| `bulan_amandemen` | text | `''` | free text, e.g. `"Juli 2026"` |
| `PERUSAHAAN_OPT` | select | `'PERUSAHAAN'` | or `'PIHAK PERTAMA'` |
| `PEJABAT_TTD_AMEN` | text | `''` | |
| `JABATAN_TTD_AMEN` | text | `''` | |
| `NAMA_KONTRAKTOR` | text | `''` | |
| `alamat_kontraktor` | textarea | `''` | |
| `KONTRAKTOR_OPT` | select | `'KONTRAKTOR'` | or `'PIHAK KEDUA'` |
| `NAMA_TTD_KONTRAKTOR` | text | `''` | |
| `JABATAN_TTD_KONTRAKTOR` | text | `''` | |
| `judul_spb` | text | `''` | |
| `jaminan_opt` | select | `'ya'` | or `'tidak'` |
| `tanggal_spb` | text | `''` | free text date, e.g. `"15 Januari 2026"` (no date picker anywhere in this app - all dates are free text) |
| `HARGA_KONTRAK` | number | `''` | raw digits, e.g. `"6500000000"` — formatted server-side |
| `Lampiran_B` | text, **readOnly** | `'Lampiran B'` | auto-computed, see §7 |
| `Lampiran_C` | text, **readOnly** | `'Lampiran C'` | auto-computed, see §7 |
| `Lampiran_D` | text, **readOnly** | `'Lampiran D'` | auto-computed, see §7 |
| `jenis_kontrak_opt` | select | `'unit_price'` | or `'lumpsum'` |
| `total_MPP_KONTRAK` | number | `''` | |
| `satuan_hari_KONTRAK` | text | `'Hari Kalender'` | |
| `MPL_KONTRAK` | number | `''` | |
| `SATUAN_HARI_MPL` | text | `'Hari Kalender'` | |
| `tgl_start_kontrak` | text | `''` | free text date |
| `tgl_selesai_kontrak` | text | `''` | free text date |
| `tambah_hari` | number | `''` | |
| `SATUAN_HARI` | text | `'Hari Kalender'` | |
| `tgl_start_amandemen` | text | `''` | free text date |
| `tgl_selesai_amandemen` | text | `''` | free text date |
| `denda_opt` | select | `'tanpa dikenakan denda'` | or the literal string `'dengan dikenakan denda keterlambatan sesuai ketentuan Kontrak'` — **the raw string is passed straight into the document**, not a code |
| `poin_pembayaran1` | text | `''` | e.g. `"2.4"`; server defaults to `'2.4'` if empty |
| `ISI_PASAL_24` | textarea | `defaultPoin24` (long checklist, see `dummyData.js`) | |
| `jenis_template` | hidden, static | `"amandemen_waktu"` | not in `fields` state — hardcoded JSX, always submitted |

### 6b. Repeating "Berita Acara" rows

React state: `beritaAcaraRows` (array of `{ J_DOK, NO_BAKP, TGL_BAKP }`), starts as
`[{ J_DOK: 'Berita Acara Kesepakatan Bersama', NO_BAKP: '', TGL_BAKP: '' }]` (row 0
is not removable). Add via `addBeritaAcaraRow()`, remove via
`removeBeritaAcaraRow(index)`, edit via `handleBeritaAcaraChange(index, field, value)`.

Submitted field names (repeated once per row, in row order):
- `J_DOK[]`
- `NO_BAKP[]`
- `TGL_BAKP[]`

### 6c. Repeating "Riwayat Amandemen" (amendment history) rows

React state: `riwayatRows` (array of `{ namaAmandemen, tambah_hari_riwayat,
tgl_start_riwayat, tgl_selesai_riwayat, denda_riwayat_opt }`). **Not directly
editable by count** — entirely derived from `AMANDEMEN_QTT` (see §7): selecting
"AMANDEMEN III" produces exactly 2 rows (history for amendments I and II). Rows can
be individually removed via an "Abaikan" (ignore) button
(`removeRiwayatRow(index)`), but are **not** added manually.

⚠️ **Naming nuance**: the client-side object key is `namaAmandemen`, but it's
rendered as `<input type="hidden" name="nama_amandemen_riwayat[]" value={row.namaAmandemen}>`
— the wire name differs from the JS variable name.

Submitted field names (repeated once per row):
- `nama_amandemen_riwayat[]` (hidden input, e.g. `"AMANDEMEN I"`)
- `tambah_hari_riwayat[]` (number, default `'0'`)
- `tgl_start_riwayat[]` (text, default `''`)
- `tgl_selesai_riwayat[]` (text, default `''`)
- `denda_riwayat_opt[]` (select: `'tanpa_denda'` | `'dengan_denda'`, default `'tanpa_denda'`)

### 6d. Server-side: what `waktuController.js` does with all of this

`generateDocxWaktu` builds a single `formData` object passed to
`docxtemplater.render(formData)` for **every** template (all 4 templates get the
same `formData`; each template's own XML just uses whichever tags it needs). Key
transforms:

- `formatRupiahDanTerbilang(HARGA_KONTRAK)` → `"Rp6.500.000.000,- (enam miliar lima
  ratus juta rupiah)"` (Indonesian currency + spelled-out number). Used for
  `HARGA_KONTRAK` only.
- `formatAngkaDanTerbilang(n)` → `"180 (seratus delapan puluh)"` (number + spelled
  out). Used for `MPL_KONTRAK`, `tambah_hari`, `total_MPP_KONTRAK`,
  `MPL_KONTRAK_AMANDEMEN`, and each riwayat row's `tambah_hari_riwayat`.
- Both formatters are backed by a recursive `fungsiTerbilang(angka)` (Indonesian
  number-to-words, handles up to triliun/trillion).
- `list_ba`: array built from `J_DOK[]`/`NO_BAKP[]`/`TGL_BAKP[]` zipped by index —
  this is the docxtemplater loop tag for Berita Acara (likely
  `{#list_ba}...{J_DOK}...{/list_ba}` inside the templates, unconfirmed — see §caveat
  below).
- `list_riwayat_waktu`: array built from the riwayat `[]` fields zipped by index,
  each entry also gets `satuan_hari_riwayat: req.body.SATUAN_HARI_MPL` injected
  (not a separate submitted field — reuses `SATUAN_HARI_MPL`) and
  `denda_riwayat: 'dengan pengenaan denda'` / `'tanpa pengenaan denda'` derived from
  `denda_riwayat_opt[i] === 'dengan_denda'`.
- `MPL_KONTRAK_AMANDEMEN`: **entirely server-computed, never submitted by the
  client** — `MPL_KONTRAK + sum(all riwayat tambah_hari_riwayat) + tambah_hari`,
  formatted. This is the "new total MPL after this amendment" figure.
- `TGL_BAKP` (scalar, no `[]`): just `tglBakp[0]` — the **first** Berita Acara row's
  date, used somewhere in the Pokok document's opening paragraph presumably.
- `"denda?"`, `"PERUSAHAAN?"`, `"KONTRAKTOR?"`, `"Lampiran_B?"`, `"Lampiran_C?"`,
  `"Lampiran_D?"`: docxtemplater tag names **containing a literal `?`** — these map
  1:1 from `denda_opt`, `PERUSAHAAN_OPT`, `KONTRAKTOR_OPT`, `Lampiran_B`,
  `Lampiran_C`, `Lampiran_D` respectively (the `Lampiran_*` ones fall back to the
  un-suffixed default string if empty).
- `pakai_jaminan` (boolean, `jaminan_opt === 'ya'`) and `is_unit_price` (boolean,
  `jenis_kontrak_opt === 'unit_price'`) — almost certainly docxtemplater
  conditional-section tags (`{#pakai_jaminan}...{/pakai_jaminan}`) controlling
  whether certain paragraphs appear at all.
- `POIN_24_TEXT` and `ISI_PASAL_24` are both set to the same value (the textarea
  content) — two tag names for compatibility, only one is presumably used per
  template.

**Honesty caveat**: the 4 `.docx` files under `templates/amandemen_waktu/` are
binary Word documents. Nobody in this project's history (including the AI that did
this revamp) has actually opened and read their internal `word/document.xml` to
confirm which exact tags each template uses — the tag list above is *inferred* from
`formData`'s keys. If you're asked to add/rename a field, the safe move is
`unzip -p file.docx word/document.xml | grep -o '{[^}]*}'` on each template first.

## 7. Key frontend logic (functions worth knowing)

All in `frontend/src/pages/AmandemenWaktu.jsx` unless noted.

- **`computeAmandemenDerivedState(value)`** — pure function. Given an `AMANDEMEN_QTT`
  string, returns `{ lampiran, riwayat }`:
  - `angka = ROMAWI_KE_ANGKA[value] || 1` (roman numeral → int, `1` if blank/unset)
  - if `angka > 1`: `Lampiran_B/C/D` get a `-{angka}` suffix (e.g. `"Lampiran C-2"`),
    and `riwayat` is a freshly generated array of `angka - 1` rows (one per prior
    amendment), each defaulted to `{ tambah_hari_riwayat: '0', ...empty dates,
    denda_riwayat_opt: 'tanpa_denda' }`.
  - if `angka <= 1`: suffix-less Lampiran names, empty `riwayat` array.
- **`handleAmandemenChange(value)`** — calls the above and applies both results to
  state. **Always fully regenerates `riwayatRows` from scratch** on every change
  (matches the original vanilla-JS app's behavior) — any manually-entered riwayat
  data is discarded if the user changes the dropdown again.
- **6-step wizard state**: `stepIndex` (0-5, currently visible step),
  `furthestIndex` (highest step ever reached — gates which dock steps are
  clickable). Steps: `Pihak & Legalitas(0) → Referensi Kontrak(1) → Berita
  Acara(2) → Waktu & Durasi(3) → Lampiran C(4) → Review & Generate(5)`.
- **`handleContinue()`** — calls `.reportValidity()` on the *current* step's
  `<fieldset>` (each step is wrapped in one, referenced via `stepRefs[i]`, a
  `createRef()` array). If invalid, native browser validation UI shows and nothing
  advances. If valid, `stepIndex` and `furthestIndex` both advance.
  - ⚠️ **Known gap**: because hidden (`display:none`) fieldsets are excluded from
    constraint validation, if a user goes back to an earlier step via the dock,
    clears a required field, then jumps *past* it again via the dock (not via
    Continue), the final submit will not catch that empty field. Only the
    linear Continue-by-Continue path is fully guarded.
- **`handleGenerateClick()`** — the last step's button. **Deliberately
  `type="button"`**, calls `formRef.current.requestSubmit()` imperatively. See §8 for
  why (a real bug we hit and fixed).
- **`handleFillDummy()`** — the "Pake Data Dummy" button. Applies
  `dummyFields`/`dummyBeritaAcara` from `dummyData.js`, and specifically overrides
  riwayat row 0 with `dummyRiwayatOverride` (since the dummy set selects "AMANDEMEN
  II", which yields exactly 1 riwayat row).
- **`handleReset()`** — "Mulai Baru". `window.confirm()`, then clears both React
  state and the persisted draft back to initial values.
- **Draft autosave**: two `useEffect`s. One runs once on mount — restores a saved
  draft from `localStorage` if present (shows a dismissible "Draf sebelumnya
  berhasil dipulihkan" banner), otherwise calls `handleAmandemenChange('')` to prime
  a fresh form's derived state. The other runs on every relevant state change and
  calls `saveDraft(...)` (debounced 600ms, see `useDraftAutosave.js`). The draft is
  cleared **optimistically** the instant a valid submit fires (`handleSubmit`,
  bound to the form's `onSubmit`) — there's no way to confirm the ZIP download
  actually completed (native form POST, not fetch), so "submit was valid" is the
  best available signal.
- **`useDraftAutosave(storageKey)`** (`hooks/useDraftAutosave.js`) — generic,
  shape-agnostic. Returns `{ loadDraft, saveDraft, clearDraft }`. Draft is stored
  under key `'amen-generator:amandemen-waktu-draft'` as
  `{ fields, beritaAcaraRows, riwayatRows, stepIndex, furthestIndex }`.

## 8. Known issues / deliberate tradeoffs / bugs already fixed

1. **Fixed — phantom form submission.** The Review step's button used to be
   `type={isLastStep ? 'submit' : 'button'}` in a ternary at the same tree
   position as the "Continue" button. React reuses the same DOM `<button>` node
   across a ternary re-render (same element type, same position, no `key`) and just
   patches its `type` attribute — so clicking "Continue" to *advance into* the
   Review step could get its own click re-interpreted as a submit-button click
   mid-event (the type flip happens synchronously before the browser finishes
   processing that same click), firing the ZIP download before Generate was ever
   pressed. **Fixed** by keeping the button permanently `type="button"` and calling
   `formRef.current.requestSubmit()` explicitly instead. General lesson for this
   codebase: never make a button's `type` attribute state-dependent.
2. **Fixed — dummy-fill data bug (inherited from the pre-revamp vanilla-JS app).**
   The original inline script tried to set `input[name="tambah_hari_amen1"]` (and
   `_amen1` siblings), fields that never existed (the real riwayat fields are
   `tambah_hari_riwayat[]` etc.) — this threw and silently aborted the rest of the
   dummy-fill (Total MPP, amendment dates, and the Lampiran-C textarea reset never
   ran). Fixed while porting to React; see the comment at the top of
   `dummyData.js`.
3. **Known, not fixed — back-edit validation gap.** See §7's note under
   `handleContinue()`.
4. **`node_modules/` is tracked in git**, from before this revamp (pre-existing
   repo wart — 2450+ files). A `.gitignore` was added this revamp (covers
   `node_modules/`, `frontend/dist/`) but it does **not** retroactively untrack
   already-committed files. `node_modules/.package-lock.json` currently shows as
   locally modified/uncommitted and was deliberately left out of the revamp commit.
   Untracking node_modules entirely (`git rm -r --cached node_modules`) is a
   reasonable future cleanup but hasn't been done — ask before doing it, it's a
   big diff.
5. **`npm audit`** reported 5 vulnerabilities (3 moderate, 1 high, 1 critical) after
   adding the new frontend deps. Not investigated or triaged yet.
6. **No automated tests anywhere.** All verification of this revamp was manual:
   build output, `curl`-driven HTTP checks against `/generate-docx`, and inspecting
   the generated `.docx` XML text content for leftover unrendered `{...}` tags
   (there were none). **Nobody has visually exercised the UI in an actual browser**
   — the environment this revamp was built in had no browser automation tool
   available. Visual/interactive QA in a real browser is still outstanding.
7. **"Amandemen Biaya / Lingkup"** is UI-only — a disabled `MenuCard` with a
   "Coming Soon" badge and an inline dismissible note on click. No route, no
   controller, no templates exist for it.
8. Several `package.json` dependencies (`archiver`, `docx`, `docx-merger`,
   `docx-templates`) are installed but **unused** by the current code path
   (`waktuController.js` only uses `pizzip` + `docxtemplater`). Possibly leftover
   from an earlier implementation attempt, or intended for the future
   Amandemen Biaya feature.

## 9. Environment/tooling gotchas hit during this revamp (useful if touching build config)

- **Vite's `root` config option is resolved relative to the config file's own
  location, not the CWD the CLI was invoked from.** Because `frontend/vite.config.js`
  is loaded via `vite build --config frontend/vite.config.js` from the repo root,
  Vite's default `root` (`process.cwd()`) pointed at the repo root, not `frontend/`,
  and couldn't find `index.html`. Fixed by explicitly computing
  `path.dirname(fileURLToPath(import.meta.url))` and setting `root`/`build.outDir`
  from that.
- **Same gotcha for Tailwind's `content` globs** (relative paths in
  `tailwind.config.js` resolved against the wrong base → 0 utility classes were
  actually scanned, tiny near-empty output CSS, only a console warning as a symptom)
  and for **PostCSS's tailwindcss-config auto-discovery** (had to explicitly pass
  `{ config: path.resolve(rootDir, 'tailwind.config.js') }` in
  `postcss.config.mjs`). All three configs now compute their own absolute directory
  via `import.meta.url` rather than trusting CWD.
- `postcss.config.js` was renamed to `postcss.config.mjs` purely to silence a
  Node "reparsing as ES module" warning, without touching root `package.json`'s
  module type (which must stay CommonJS for `server.js`).

## 10. Design tokens (Tailwind)

- Brand color (`frontend/tailwind.config.js` → `theme.extend.colors.brand`):
  `DEFAULT: '#2096C4'`, `dark: '#186a8c'`, `light: '#e8f5fa'`.
- Fonts: `Urbanist` (headings, `font-heading` Tailwind class) and `Open Sans` (body,
  default), loaded via Google Fonts `<link>` in `frontend/index.html`. No
  self-hosted fonts.
- Step color-coding (`StepPanel.jsx`'s `COLOR_MAP`, one per wizard step): blue,
  purple, green (emerald), orange, red (rose), and `brand` (for the Review step) —
  each maps to a `border-l-{color}-500` + `bg-{color}-500` pair. Full class strings
  are written out literally in that file (not string-concatenated) so Tailwind's
  content scanner picks them up despite being selected at runtime.
- Icon set: `lucide-react` exclusively. Bootstrap Icons (used by the old pre-revamp
  HTML) were fully removed.

## 11. Git state at time of writing

- Branch `frontend-revamp`, tracking `origin/frontend-revamp`, 1 commit ahead of
  `main`:
  - `d69d2cb` "beta one" (shared base with `main`)
  - `e40ed72` "Rebuild frontend as React + Tailwind step-wizard, Alkademi-styled"
    (this revamp, already pushed)
- No PR opened yet.
- Remote: `https://github.com/alifrizkiax/amen-generator.git`.

## 12. If you're an AI picking this up cold, start here

1. Read §6 (the contract) before changing any field name, in either direction.
2. `waktuController.js` is the entire backend logic surface — one file, ~200 lines.
3. `frontend/src/pages/AmandemenWaktu.jsx` is the entire form logic surface — one
   file, ~800 lines, deliberately not split further because the state (fields,
   dynamic rows, step index) is genuinely one cohesive unit.
4. Don't reintroduce a `type="submit"` button anywhere near conditional rendering
   without reading §8.1 first.
5. There is no design doc beyond this file and Tailwind's own config — no Figma,
   no component library beyond what's in `frontend/src/components/`.
