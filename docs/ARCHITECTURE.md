# Development architecture and handoff

## Repository boundaries

- `index.html` and `assets/css/styles.css`: existing public portfolio case study, intentionally kept independent of the application.
- `pms-case-study.html`: existing compatibility redirect; preserve routes and anchors.
- `prototype/`: dependency-free interactive demo; its own scoped styles, data, rules and entry point.
- `tests/`: domain-rule regression tests for the prototype.
- `docs/`: product requirements and architecture; update when scope changes.

The prototype may be deployed publicly with fictional fixtures only. Its state is in memory and resets on reload; user role labels are workflow context, not security controls.

## Proposed future application structure

Do not bind production code to the static case study. Introduce a separate application when backend work begins (suggested TypeScript frontend, server API and relational database; validate stack with the owner).

```
apps/web/           # authenticated POS, inventory, alerts, supplier and admin screens
services/api/       # server-side authorization, business rules, transactional API
packages/domain/    # shared types and validation; server remains authoritative
packages/ui/        # accessible shared components and semantic design tokens
database/           # versioned schema migrations, indexes and demo-only seed
tests/              # domain, API, integration, accessibility and E2E checks
docs/               # evolving PRD, decision records and deployment/runbooks
```

Keep the case study and demo routes stable and deploy the authenticated product separately from the public portfolio.

## Proposed data model

- Store, User, Role, UserStoreRole
- Product/SKU, Batch (store, SKU, lot, expiry metadata, sellability status)
- InventoryMovement (receive/reserve/sale/adjust/return/quarantine/reversal)
- Sale, SaleLine (exact batch), receipt reference
- Supplier, Invoice, Payment, Credit, Allocation
- Alert and RemediationTask (rule, source entity, status)
- AuditEvent (actor, store, entity, timestamp, reason and change context)

Use integer minor currency units; avoid floating-point arithmetic for money. Store immutable transaction snapshots and preserve historical prices. Define retention and permissions with domain review.

## Proposed API boundaries (not implemented)

- `GET /products`, `GET /batches`, `POST /inventory/receipts`
- `POST /sales/validate`, `POST /sales` (idempotency key; authoritative validation and commit in one transaction)
- `GET /alerts`, `POST /alerts/:id/tasks`, `POST /inventory/adjustments`
- `GET /suppliers/:id/statement`, `POST /invoices`, `POST /payments`, `POST /credits`

Every request must be authenticated and scoped to permitted stores. Recompute eligibility/availability on the server; lock or conditionally update inventory rows within the transaction; prevent overselling and duplicate transactions. Never persist private information in public demo code. Implement audit events, backups, operational monitoring and recovery before pilot.

## Definition of done

- Reviewed PRD requirement and acceptance criteria, including negative and edge cases.
- Tested permission, date, stock, concurrency and financial reconciliation rules where relevant.
- Accessible keyboard and responsive behavior, readable error states, no unresolved critical defects.
- Domain and legal review before any real pharmacy use. Test fixtures are synthetic.
- Reviewed migration/rollback, deployment, and data recovery plans; verify production only after release.

## Local prototype checks

```sh
python3 scripts/check-site.py
node --test tests/*.test.mjs
python3 -m http.server 8000
```

Open `http://localhost:8000/` for the case study and `http://localhost:8000/prototype/` for the demo. Review 390px mobile and desktop viewports; exercise blocked checkout, swap, alert task drafting, and supplier statement. No dependency installation is required.
