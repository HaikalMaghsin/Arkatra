import type { BlockCode } from "@/lib/canvas-schema";

export interface BlockDefinition {
  code: BlockCode;
  name: string;
  category: "FINANCE" | "SALES" | "PROCUREMENT" | "INVENTORY" | "PROJECTS";
  description: string;
  defaultGridSpan: 4 | 6 | 12;
  defaultTitle: string;
}

export const BLOCK_REGISTRY: Record<BlockCode, BlockDefinition> = {
  kpi_cashflow: {
    code: "kpi_cashflow",
    name: "Ringkasan KPI Kas & Laba",
    category: "FINANCE",
    description: "Saldo kas, piutang, utang vendor, dan estimasi laba berjalan.",
    defaultGridSpan: 12,
    defaultTitle: "Ringkasan Keuangan",
  },
  cashflow_chart: {
    code: "cashflow_chart",
    name: "Grafik Arus Kas Bulanan",
    category: "FINANCE",
    description: "Perbandingan uang masuk vs keluar per bulan.",
    defaultGridSpan: 6,
    defaultTitle: "Arus Kas",
  },
  invoice_table: {
    code: "invoice_table",
    name: "Daftar Tagihan Klien (O2C)",
    category: "SALES",
    description: "Tabel invoice, status jatuh tempo, dan catat pelunasan.",
    defaultGridSpan: 6,
    defaultTitle: "Tagihan & Invoice",
  },
  bill_approval: {
    code: "bill_approval",
    name: "Pengeluaran & Approval (P2P)",
    category: "PROCUREMENT",
    description: "Antrean tagihan vendor & pengajuan biaya menunggu persetujuan.",
    defaultGridSpan: 6,
    defaultTitle: "Tagihan Vendor & Approval",
  },
  project_rab: {
    code: "project_rab",
    name: "Pelacak Proyek & RAB",
    category: "PROJECTS",
    description: "Anggaran RAB vs realisasi biaya dan progres termin.",
    defaultGridSpan: 6,
    defaultTitle: "Proyek & RAB",
  },
  inventory_stock: {
    code: "inventory_stock",
    name: "Monitor Stok & Gudang",
    category: "INVENTORY",
    description: "Stok tersedia per gudang dan peringatan stok minimum.",
    defaultGridSpan: 6,
    defaultTitle: "Stok & Gudang",
  },
};