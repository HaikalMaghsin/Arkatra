import { z } from "zod";

export const BlockCodeSchema = z.enum([
  "kpi_cashflow",
  "cashflow_chart",
  "invoice_table",
  "bill_approval",
  "project_rab",
  "inventory_stock",
]);

export type BlockCode = z.infer<typeof BlockCodeSchema>;

export const PageBlockConfigSchema = z.object({
  blockCode: BlockCodeSchema,
  gridSpan: z.union([z.literal(4), z.literal(6), z.literal(12)]).default(6),
  orderIndex: z.number().int().min(0),
  schemaVersion: z.literal(1).default(1),
  config: z.object({
    title: z.string().min(2).max(60),
    subtitle: z.string().max(120).optional(),
    customLabels: z.record(z.string(), z.string()).optional(),
  }),
});

export const WorkspacePageBlueprintSchema = z.object({
  title: z.string().min(2).max(40),
  slug: z.string().min(1).max(40).regex(/^[a-z0-9-]+$/),
  icon: z.string().default("LayoutDashboard"),
  orderIndex: z.number().int().min(0),
  blocks: z.array(PageBlockConfigSchema).min(1).max(8),
});

export const AiWorkspaceBlueprintSchema = z.object({
  sector: z.string().min(2).max(60),
  summary: z.string().min(5).max(240),
  pages: z.array(WorkspacePageBlueprintSchema).min(1).max(6),
});

export type AiWorkspaceBlueprint = z.infer<typeof AiWorkspaceBlueprintSchema>;