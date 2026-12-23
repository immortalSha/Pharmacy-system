# Maintenance instructions

- This is a dependency-free static portfolio case study. Keep `index.html` at the repository root as the current editable page.
- Use `assets/css/styles.css` for presentation. Preserve the existing visual design unless the owner asks for a redesign.
- Use descriptive lowercase filenames in `assets/images/` and `assets/videos/` when adding media.
- Do not replace archived versions or compatibility pages with a second editable copy of the current site. Keep the existing public URLs and anchor IDs working.
- Preserve attribution, case-study content, metrics qualifications and client confidentiality. Avoid introducing unsupported claims.
- Before merging, run `python3 scripts/check-site.py`, preview on desktop/mobile, and check the diff. Confirm the deployment before claiming it is live.
