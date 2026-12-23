# Mini PRD — Pharmacy Management System

**Product owner / designer:** Sachin Kumar M  
**Version:** 0.1 · 23 Dec 2026 · Proposed for validation  
**Product stage:** Portfolio case study + interactive prototype; production MVP not yet built.

## 1. Product vision

Help independent pharmacies manage day-to-day billing, batch inventory, and supplier balances in one workspace. Reduce preventable inventory mistakes without slowing routine work. Calibrate friction to the risk: routine actions stay quick; costly actions require confirmation; unsafe sales are blocked.

## 2. Problem and opportunity

- Counter staff must find a sellable batch quickly while serving customers. Expired or unavailable batches must not be sold.
- Managers need actionable prioritization, not an undifferentiated stream of low-stock and expiry alerts.
- Owners need a trustworthy, reconcilable view of supplier balances and due dates.

These are design hypotheses drawn from the existing case study, not findings from validated user interviews or performance measurements.

## 3. Users and jobs to be done

| Role | Primary job | Desired outcome |
| --- | --- | --- |
| Cashier | Search/scan catalog, select batch, manage cart, complete eligible sale | Clear resolution for blocked items; uninterrupted eligible cart work |
| Pharmacist | Review restricted or questionable items, manage inventory safety exceptions | Record accountable decisions within authorized permissions |
| Store manager | Triage alerts, receive stock, request replenishment or quarantine | Timely actions with traceable inventory movements |
| Owner/admin | Manage roles, reconcile supplier invoices/payments, export statements | Accurate outstanding balances and accountability |

## 4. MVP scope and acceptance criteria

| ID / Priority | Feature | Acceptance criteria |
| --- | --- | --- |
| P0-01 | Authentication and role-based authorization | Unique staff accounts; role/store access enforced server-side; privileged actions logged; unauthorized requests denied. |
| P0-02 | Catalog and batch inventory | SKU, batch/lot, expiry, quantity, status, supplier and price captured. Receive stock with validated positive quantities. Stock cannot become negative. |
| P0-03 | POS and expired-batch prevention | A blocked batch remains visible in the cart with a reason and remove/swap action. Suggest an available eligible batch of the same SKU. Revalidate batch eligibility and stock on the server at final checkout. No sale override for expired batches. A rejected sale must not decrement stock or create a receipt. |
| P0-04 | Alerts and remediation | Manager can identify expired, near-expiry and low-stock items by urgency; each opens an appropriate task (quarantine review, expiry review, replenishment draft). Acknowledgment is recorded but does not falsely resolve inventory risk. Thresholds configurable by authorized role. |
| P0-05 | Supplier ledger | Record supplier invoices, credits and payments; derive balance and aging from open amounts and due dates; reconcile statement totals, filters and export. |
| P0-06 | Audit history and recovery | Actor, store, time, operation, entity, before/after values and reason captured for sensitive changes; correction/reversal recorded rather than silently deleting history. Backup and restore tested. |
| P1-01 | Stock adjustments and returns | Capture reason; validate counts, use authorized approval for high-risk adjustments; route returned items to review rather than automatically making them sellable. |
| P1-02 | Reporting and exports | Inventory movement, expiry exposure, daily sales, supplier aging and audit views; exports respect access permissions. |
| P1-03 | Responsive manager view | Mobile alert summary and task review; desktop full triage and stock tables; POS optimized for counter use. |

**Out of scope for MVP:** e-prescribing, prescribing/dosing advice, insurance claims, payment processing integrations, multi-branch transfers, patient records, controlled-product workflows, automated procurement and AI recommendations. These require separate domain, privacy and security review.

## 5. Key journeys

1. **Checkout:** search or scan SKU → select exact batch → validate availability → add item → block invalid line with reason → remove or swap eligible batch → review cart → revalidate atomically → commit transaction and generate receipt.
2. **Inventory:** manager opens alerts → filter by urgency → inspect batch, reason and quantity → create remediation task → authorized user completes inventory action → update status and audit history.
3. **Supplier:** owner opens ledger → select supplier/date range → inspect open invoices, credits and payments → reconcile totals → review/print/export statement.
4. **Stock receiving:** select supplier/invoice → enter SKU, batch, expiry and quantity → validate data → post movements → review updated inventory.

## 6. UX and quality requirements

- Reuse the existing ink/teal/amber/red palette with explicit text and icons; never convey meaning by color alone.
- Keyboard-accessible controls, visible focus, descriptive labels, mobile reflow, meaningful empty/loading/error states and screen-reader announcements. Target WCAG 2.2 AA; verify in testing.
- Alerts are ranked by urgency, with explainable rules and action labels; do not hide unresolved safety warnings when adapting onboarding copy.
- No real patient, pharmacy or supplier records in public demos. Production should minimize collection, restrict access by role and store, encrypt sensitive data, and protect audit and backup access.
- Use authoritative server time and validated expiry policies; fail closed when eligibility cannot be established. Concurrent checkout must prevent overselling; repeat requests must not duplicate sales.
- Validate jurisdiction-specific pharmacy, accounting, retention, tax, expiry-label and prescription rules with a qualified pharmacist and local legal/accounting specialists before release. This PRD does not assert compliance.

## 7. Success metrics (proposed targets, not measured results)

| Metric | Proposed target / evaluation |
| --- | --- |
| Expired-batch test scenarios blocked | 100% in agreed acceptance suite, including bypass attempts |
| Inventory consistency | Zero negative stock or duplicate checkout transactions in concurrency tests |
| Checkout usability | At least 90% of 5–8 representative participants complete an eligible checkout without assistance in formative testing |
| Alert usability | At least 90% identify the most urgent item and next action in formative testing |
| Supplier statement accuracy | 100% reconciliation against test ledger fixtures, with credits and partial payments |
| Operational outcomes | Baseline and measure checkout time, stockouts, expiry losses and reconciliation time during a supervised pilot |

## 8. Delivery roadmap

| Milestone | Deliverable | Exit criterion |
| --- | --- | --- |
| 0 — Design | Case study, PRD, isolated browser prototype and sample fixtures | Demonstrate three core workflows; no production claims |
| 1 — Foundation | Auth, store/role model, database schema, inventory API, automated tests | Permission and validation tests pass |
| 2 — Transaction MVP | Catalog, receiving, batch-safe POS, stock movement ledger, receipts | Atomic checkout and concurrent stock tests pass |
| 3 — Operations | Alert center, supplier ledger, export, adjustments and reporting | Workflow acceptance checks and reconciliation pass |
| 4 — Pilot readiness | Accessibility, security and domain review; backups, monitoring, training | Qualified review and supervised pilot sign-off |

## 9. Assumptions and open questions

- Start with a single pharmacy/store and INR; confirm target geography, store scale, device mix and offline requirements before implementation.
- Confirm barcode formats, exact expiry labeling policy, authorized roles and inventory-remediation process with a pharmacist.
- Confirm tax/receipt needs, accounting integrations and supplier credit/return workflows with the owner.
- Establish user research, real operational baselines and rollout/support responsibilities before committing to numeric business outcomes.

## 10. Current prototype vs. production

The separate `prototype/` workspace demonstrates batch blocking/swap, checkout against a small in-memory catalog, prioritized alert tasks, supplier aging and printable statements using synthetic fixtures and a fixed example date. It does not implement authentication, a database, durable auditing, actual payment processing, approved expiry policies, real procurement, or compliance validation. Do not use it for real dispensing, inventory, or financial decisions.

Related: [Technical roadmap](ARCHITECTURE.md) · [Design case study](../index.html)
