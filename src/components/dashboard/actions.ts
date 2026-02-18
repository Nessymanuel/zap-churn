import { customers, kpis, riskDistribution, segmentSummary, topFactors } from "./data";
import type { Customer, ViewKey } from "./types";

function triggerDownload(filename: string, content: string, contentType = "text/plain;charset=utf-8;") {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportCustomersCsv(rows: Customer[]) {
  const header = ["ID", "Cliente", "Segmento", "Score", "Risco", "Receita", "Tempo de casa", "Ultimo contato", "Acao sugerida"];
  const body = rows.map((c) => [c.id, c.name, c.segment, c.score.toFixed(2), c.risk, c.revenue, c.tenure, c.lastContact, c.action]);
  const csv = [header, ...body]
    .map((row) => row.map((item) => `"${String(item).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  triggerDownload("clientes-churn.csv", csv, "text/csv;charset=utf-8;");
}

export function exportByView(view: ViewKey) {
  if (view === "clientes") {
    exportCustomersCsv(customers);
    return;
  }

  const report = [
    "Relatorio de Churn - ZAP",
    `Visao: ${view}`,
    `Data: ${new Date().toLocaleString("pt-PT")}`,
    "",
    "KPIs",
    ...kpis.map((k) => `- ${k.label}: ${k.value}`),
    "",
    "Distribuicao de risco",
    ...riskDistribution.map((r) => `- ${r.risk}: ${r.count} (${r.share}%)`),
    "",
    "Segmentos",
    ...segmentSummary.map((s) => `- ${s.segment}: ${s.clients} clientes | churn ${s.churn}`),
    "",
    "Fatores de evasao",
    ...topFactors.map((f) => `- ${f.factor}: ${f.impact}%`),
  ].join("\n");

  triggerDownload(`relatorio-${view}.txt`, report);
}

export function generateExecutiveReport() {
  const content = [
    "Relatorio Executivo de Churn",
    `Gerado em: ${new Date().toLocaleString("pt-PT")}`,
    "",
    ...kpis.map((k) => `${k.label}: ${k.value}`),
  ].join("\n");
  triggerDownload("relatorio-executivo.txt", content);
}

export function generateOperationalReport() {
  const highRisk = customers.filter((c) => c.risk === "Alto");
  const content = [
    "Relatorio Operacional de Clientes em Alto Risco",
    `Gerado em: ${new Date().toLocaleString("pt-PT")}`,
    "",
    ...highRisk.map((c) => `${c.id} | ${c.name} | ${c.segment} | ${c.action}`),
  ].join("\n");
  triggerDownload("relatorio-operacional.txt", content);
}

export function printCurrentPage() {
  window.print();
}
