import { topFactors } from "../data";

export function FactorsView() {
  return (
    <div className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
      <h2 className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Principais fatores de evasao</h2>
      <ul className="space-y-3">
        {topFactors.map((item) => (
          <li key={item.factor}>
            <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.1em]">
              <span>{item.factor}</span>
              <span className="font-mono">{item.impact}%</span>
            </div>
            <div className="h-3 border border-zinc-200 bg-[var(--zap-white)]">
              <div className="h-full bg-[var(--zap-yellow)]" style={{ width: `${item.impact}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
