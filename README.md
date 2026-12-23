# Pharmacy Management System

A static product-design case study covering expired-medicine sale protection, inventory prioritization and supplier balances.

Live portfolio case study: https://pharmacy-system-snowy.vercel.app/

## Source layout

- `index.html` — single editable source for the current case study and content.
- `assets/css/styles.css` — page styling, layout, tokens and responsive rules.
- `scripts/check-site.py` — local asset, link and anchor validation.
- `AGENTS.md` — maintenance and collaboration guidance.

The former `pms-case-study.html` path remains a compatibility link to the home page.

The case study is intentionally HTML/CSS only. Its footer now links back to the portfolio; no JavaScript or framework is needed.

## Preview and check

No framework, dependency install or build step is required. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ and preview at desktop and mobile widths. Run:

```sh
python3 scripts/check-site.py
```

## Future updates

1. Use a feature branch and update the relevant source file.
2. Put new images and videos under `assets/images/` and `assets/videos/` with descriptive, lowercase filenames.
3. Keep the root `index.html`, existing anchors and case-study URLs stable; add a compatibility link if a URL changes.
4. Preview, test links and interactions, and review content claims before merging into `main`.
5. Check the Vercel production deployment and public URL after merging. Preserve the previous deployment for rollback.

Before publishing new portfolio material, confirm permission to share any employer or client information. Do not present illustrative results as measured outcomes.
