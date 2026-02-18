export type ViewKey =
  | "dashboard"
  | "clientes"
  | "segmentos"
  | "fatores"
  | "relatorios"
  | "configuracoes";

export type RiskLevel = "Alto" | "Medio" | "Baixo";

export type Customer = {
  id: string;
  name: string;
  segment: string;
  score: number;
  risk: RiskLevel;
  revenue: string;
  tenure: string;
  lastContact: string;
  action: string;
};

export type Kpi = {
  label: string;
  value: string;
};

export type SegmentSummaryItem = {
  segment: string;
  clients: string;
  churn: string;
  risk: RiskLevel;
};

export type TopFactor = {
  factor: string;
  impact: number;
};

export type RiskDistributionItem = {
  risk: RiskLevel;
  count: number;
  share: number;
};
