import type { RiskLevel } from "./types";

export function riskBadge(risk: RiskLevel) {
  if (risk === "Alto") return "bg-[var(--zap-magenta)] text-[var(--zap-white)] border-[var(--zap-magenta)]";
  if (risk === "Medio") return "bg-[var(--zap-yellow)] text-[var(--zap-black)] border-[var(--zap-yellow)]";
  return "bg-[var(--zap-blue)] text-[var(--zap-white)] border-[var(--zap-blue)]";
}

export function riskBarColor(risk: string) {
  if (risk === "Alto") return "var(--zap-magenta)";
  if (risk === "Medio") return "var(--zap-yellow)";
  return "var(--zap-blue)";
}
