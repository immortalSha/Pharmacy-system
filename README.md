# Pharmacy Management System

A product-design case study and independent interactive prototype covering expired-batch sale protection, inventory prioritization and supplier balances. The public case study remains a static portfolio page; the prototype is a fictional, in-memory concept, not a production pharmacy application.

Live portfolio case study: https://pharmacy-system-snowy.vercel.app/

## Product planning

- [Mini PRD](docs/MINI-PRD.md) — product goals, roles, MVP requirements, acceptance criteria, success metrics and roadmap.
- [Architecture and handoff](docs/ARCHITECTURE.md) — repository boundaries, proposed data model/API and definition of done.
- [Interactive prototype](prototype/index.html) — demo POS, alert center and supplier ledger.

## Source layout

- `index.html` — single editable source for the current case study and content.
- `assets/css/styles.css` — page styling, layout, tokens and responsive rules.
- `prototype/index.html`, `styles.css`, `app.mjs` — separate interactive application UI.
- `prototype/domain.mjs`, `data.mjs` — demo rules and fictional fixtures.
- `tests/domain.test.mjs` — regression tests for the demo business rules.
- `docs/` — product planning and technical handoff.
- `scripts/check-site.py` — local asset, link and anchor validation.
- `AGENTS.md` — maintenance and collaboration guidance.

The former `pms-case-study.html` path remains a compatibility link to the home page.

The case study is intentionally HTML/CSS only. Its footer links to the portfolio and the interactive concept at a separate path. The prototype uses browser JavaScript modules; no framework or dependency installation is needed.

## Preview and check

No framework, dependency install or build step is required. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ for the case study and http://localhost:8000/prototype/ for the demo. Preview both at desktop and mobile widths. Run:

```sh
python3 scripts/check-site.py
node --test tests/*.test.mjs
```

The example date is fixed and all prototype state is reset on refresh. Use only synthetic records; no auth, backend, payment integration or real pharmacy operations are implemented.

## Future updates

1. Use a feature branch and update the relevant source file.
2. Put new images and videos under `assets/images/` and `assets/videos/` with descriptive, lowercase filenames.
3. Keep the root `index.html`, existing anchors and case-study URLs stable; add a compatibility link if a URL changes.
4. Preview, test links and interactions, and review content claims before merging into `main`.
5. Check the Vercel production deployment and public URL after merging. Preserve the previous deployment for rollback.

Before publishing new portfolio material, confirm permission to share any employer or client information. Do not present illustrative results as measured outcomes.
