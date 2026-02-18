import { kpis, monthlyChurn, months, riskDistribution } from "../data";
import { riskBarColor } from "../utils";

export function DashboardView() {
  return (
    <div className="grid h-full gap-3 grid-rows-[auto_1fr]">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <article key={item.label} className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--zap-magenta)]">{item.label}</p>
            <p className="mt-2 font-mono text-2xl font-black text-[var(--zap-blue)]">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="grid min-h-0 gap-3 xl:grid-cols-3">
        <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm xl:col-span-2">
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Tendencia mensal de churn (%)</h2>
          <div className="flex h-44 items-end gap-2 border-b border-l border-zinc-200 px-2 pb-2">
            {monthlyChurn.map((value, idx) => (
              <div key={months[idx]} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full bg-[var(--zap-magenta)]" style={{ height: `${value * 6}px` }} />
                <span className="text-[10px] font-bold uppercase text-[var(--zap-blue)]">{months[idx]}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Distribuicao de risco</h2>
          <ul className="space-y-3">
            {riskDistribution.map((item) => (
              <li key={item.risk}>
                <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.1em]">
                  <span>{item.risk}</span>
                  <span className="font-mono">{item.count}</span>
                </div>
                <div className="h-4 border border-zinc-200 bg-[var(--zap-white)]">
                  <div className="h-full" style={{ width: `${item.share}%`, backgroundColor: riskBarColor(item.risk) }} />
                </div>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
