# Maintenance instructions

- This is a dependency-free static portfolio case study. Keep `index.html` at the repository root as the current editable page.
- Use `assets/css/styles.css` for presentation. Preserve the existing visual design unless the owner asks for a redesign.
- Use descriptive lowercase filenames in `assets/images/` and `assets/videos/` when adding media.
- Do not replace archived versions or compatibility pages with a second editable copy of the current site. Keep the existing public URLs and anchor IDs working.
- Preserve attribution, case-study content, metrics qualifications and client confidentiality. Avoid introducing unsupported claims.
- Before merging, run `python3 scripts/check-site.py` and `node --test tests/*.test.mjs`, preview both the case study and prototype on desktop/mobile, and check the diff. Confirm the deployment before claiming it is live.

## Application concept

- Keep the independent interactive demo under `prototype/`; do not turn the portfolio case study into the production app.
- Keep demo rules in `prototype/domain.mjs`, fictional fixtures in `prototype/data.mjs`, and regression checks in `tests/`.
- Document changes to scope in `docs/MINI-PRD.md`; use `docs/ARCHITECTURE.md` for planned production boundaries.
- Never introduce real patient, store or supplier data into this public repository. Treat prototype safeguards as illustrative until server-side enforcement and qualified domain review are complete.
