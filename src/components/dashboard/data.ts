import type {
  Customer,
  Kpi,
  RiskDistributionItem,
  SegmentSummaryItem,
  TopFactor,
  ViewKey,
} from "./types";

export const kpis: Kpi[] = [
  { label: "Total de clientes", value: "12.480" },
  { label: "Clientes ativos", value: "11.932" },
  { label: "Taxa de churn", value: "18.4%" },
  { label: "Receita em risco", value: "AOA 58.2M" },
];

export const monthlyChurn: number[] = [12, 14, 15, 16, 17, 18, 19, 18, 17, 19, 20, 18];

export const months: string[] = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export const riskDistribution: RiskDistributionItem[] = [
  { risk: "Alto", count: 1156, share: 9 },
  { risk: "Medio", count: 3248, share: 26 },
  { risk: "Baixo", count: 8076, share: 65 },
];

export const segmentSummary: SegmentSummaryItem[] = [
  { segment: "Residencial", clients: "7.420", churn: "19.2%", risk: "Alto" },
  { segment: "Residencial Premium", clients: "1.880", churn: "14.5%", risk: "Medio" },
  { segment: "PME", clients: "2.140", churn: "20.8%", risk: "Alto" },
  { segment: "Corporate", clients: "1.040", churn: "9.7%", risk: "Baixo" },
];

export const topFactors: TopFactor[] = [
  { factor: "Queda de uso semanal", impact: 31 },
  { factor: "Atraso recorrente no pagamento", impact: 24 },
  { factor: "Mais de 3 tickets sem resolucao", impact: 18 },
  { factor: "Baixa adesao a servicos extras", impact: 16 },
  { factor: "Sem contato nos ultimos 45 dias", impact: 11 },
];

export const customers: Customer[] = [
  { id: "ZAP-001", name: "L. Mendes", segment: "Residencial Premium", score: 0.92, risk: "Alto", revenue: "AOA 320.000", tenure: "4 anos", lastContact: "2 dias", action: "Contato comercial em 24h" },
  { id: "ZAP-014", name: "Nova Vida Lda", segment: "PME", score: 0.81, risk: "Alto", revenue: "AOA 190.000", tenure: "2 anos", lastContact: "5 dias", action: "Oferta de estabilizacao" },
  { id: "ZAP-031", name: "M. Pascoal", segment: "Residencial", score: 0.64, risk: "Medio", revenue: "AOA 98.000", tenure: "1 ano", lastContact: "9 dias", action: "Campanha com bonus de dados" },
  { id: "ZAP-052", name: "Rumo Digital", segment: "Corporate", score: 0.37, risk: "Baixo", revenue: "AOA 420.000", tenure: "6 anos", lastContact: "1 dia", action: "Acompanhamento mensal" },
  { id: "ZAP-067", name: "A. Chingola", segment: "Residencial", score: 0.58, risk: "Medio", revenue: "AOA 75.000", tenure: "8 meses", lastContact: "12 dias", action: "Suporte tecnico preventivo" },
];

export const viewLabels: Record<ViewKey, string> = {
  dashboard: "Dashboard",
  clientes: "Clientes",
  segmentos: "Segmentos",
  fatores: "Fatores de Churn",
  relatorios: "Relatorios",
  configuracoes: "Configuracoes",
};
