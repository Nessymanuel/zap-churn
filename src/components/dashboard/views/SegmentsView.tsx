import { segmentSummary } from "../data";
import type { RiskLevel } from "../types";
import { riskBadge } from "../utils";

export function SegmentsView() {
  return (
    <div className="grid h-full gap-3 xl:grid-cols-3">
      <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm xl:col-span-2">
        <h2 className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Desempenho por segmento</h2>
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b border-zinc-200 text-[10px] uppercase tracking-[0.15em] text-[var(--zap-magenta)]">
              <th className="px-3 py-2">Segmento</th>
              <th className="px-3 py-2">Clientes</th>
              <th className="px-3 py-2">Churn</th>
              <th className="px-3 py-2">Risco</th>
            </tr>
          </thead>
          <tbody>
            {segmentSummary.map((segment) => (
              <tr key={segment.segment} className="border-b border-zinc-200 text-sm">
                <td className="px-3 py-3 font-semibold">{segment.segment}</td>
                <td className="px-3 py-3 font-mono">{segment.clients}</td>
                <td className="px-3 py-3 font-mono">{segment.churn}</td>
                <td className="px-3 py-3">
                  <span className={`inline-flex border px-2 py-1 text-[10px] font-black uppercase tracking-[0.1em] ${riskBadge(segment.risk as RiskLevel)}`}>
                    {segment.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

      <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Resumo</h2>
        <p className="text-sm">Segmento com maior churn: <strong>PME</strong>.</p>
        <p className="mt-2 text-sm">Segmento com maior receita: <strong>Corporate</strong>.</p>
        <p className="mt-2 text-sm">Segmento com maior volume: <strong>Residencial</strong>.</p>
      </article>
    </div>
  );
}
