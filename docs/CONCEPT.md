# Arkatra — Concept & Architecture Blueprint (v1.0)

> **Tagline:** Open-source AI-orchestrated modular ERP. Describe your business, assemble your workspace.
> **License:** GNU AGPL-3.0

## 1. Core Problem & Solution
UMKM dan perusahaan berkembang terjebak di antara ERP konvensional yang kaku/lama diimplementasikan dan platform no-code global yang mahal per kursi (USD) tanpa logika akuntansi bawaan.

**Arkatra** memakai pola **Schema-Driven Composable Engine**:
1. Owner menuliskan kebutuhan bisnisnya dalam bahasa natural (Indonesia/Inggris).
2. AI berperan sebagai *orchestrator* yang memilih blok fungsi dari katalog resmi (`BLOCK_REGISTRY`), menyesuaikan label industri (mis. RAB, Termin, Kasbon), dan menyusunnya dalam format JSON tervalidasi Zod.
3. Frontend merender kanvas *drag-and-drop* di atas **Core Kernel ERP** (RBAC dinamis, Master Data, Akuntansi *double-entry*, dan Audit Trail).

## 2. Database Scope (Level 2 Operational ERP — 8 Modules, 41 Tables)
1. **Core, Organisasi & RBAC (8 tabel):** `workspaces`, `branches`, `departments`, `users`, `workspace_members`, `roles`, `permissions`, `role_permissions`
2. **Master Data & Pajak (5 tabel):** `contacts`, `item_categories`, `items`, `tax_rates`, `document_sequences`
3. **Akuntansi R2R & Audit (5 tabel):** `chart_of_accounts`, `fiscal_periods`, `journal_entries`, `journal_lines`, `audit_logs`
4. **Penjualan O2C (5 tabel):** `quotations`, `sales_orders`, `invoices`, `invoice_lines`, `payments`
5. **Pembelian & Approval P2P (6 tabel):** `purchase_requests`, `purchase_orders`, `vendor_bills`, `vendor_bill_lines`, `approval_rules`, `approval_logs`
6. **Inventory & Gudang (4 tabel):** `warehouses`, `stock_levels`, `stock_movements`, `stock_opnames`
7. **Project & RAB (4 tabel):** `projects`, `project_budget_lines`, `project_milestones`, `project_expenses`
8. **AI & Kanvas Modular (4 tabel):** `block_catalog`, `workspace_pages`, `page_blocks`, `ai_generation_logs`

## 3. Execution Roadmap (4 Sprints)
- **Sprint 1:** Setup Docker/PostgreSQL, RBAC Dinamis (Modul 1), AI Prompt-to-JSON + Kanvas Drag-and-Drop (Modul 8) dengan 6 blok starter + Demo Mode.
- **Sprint 2:** Master Data (Modul 2), Double-Entry Accounting Engine (Modul 3), dan Sales/Invoice O2C (Modul 4).
- **Sprint 3:** Procurement, Vendor Bills, & Multi-Level Approval Engine (Modul 5).
- **Sprint 4:** Sector Domain Packs — Inventory/Gudang (Modul 6) & Project/RAB (Modul 7) + PostgreSQL RLS produksi.