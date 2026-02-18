import { useMemo, useState } from "react";
import { customers } from "../data";
import { riskBadge } from "../utils";
import type { Customer, RiskLevel } from "../types";
import { exportCustomersCsv } from "../actions";

export function CustomersView() {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("Todos os segmentos");
  const [risk, setRisk] = useState("Todos os riscos");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [statusById, setStatusById] = useState<Record<string, "Pendente" | "Em curso" | "Concluida">>({});

  const filtered = useMemo(() => {
    return customers.filter((customer) => {
      const matchQuery =
        customer.id.toLowerCase().includes(query.toLowerCase()) ||
        customer.name.toLowerCase().includes(query.toLowerCase());
      const matchSegment = segment === "Todos os segmentos" || customer.segment === segment;
      const matchRisk = risk === "Todos os riscos" || customer.risk === (risk as RiskLevel);
      return matchQuery && matchSegment && matchRisk;
    });
  }, [query, risk, segment]);

  function handleSaveAction() {
    if (!selectedCustomer) return;
    setStatusById((prev) => ({ ...prev, [selectedCustomer.id]: "Em curso" }));
    setSelectedCustomer(null);
  }

  return (
    <div className="grid h-full gap-3 grid-rows-[auto_1fr]">
      <div className="grid gap-3 rounded-lg bg-[var(--zap-white)] p-4 shadow-sm md:grid-cols-5">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-10 rounded-sm border border-zinc-300 px-3 text-sm outline-none focus:border-[var(--zap-yellow)]"
          placeholder="Pesquisar cliente"
        />
        <select
          value={segment}
          onChange={(event) => setSegment(event.target.value)}
          className="h-10 rounded-sm border border-zinc-300 px-3 text-sm outline-none focus:border-[var(--zap-yellow)]"
        >
          <option>Todos os segmentos</option>
          <option>Residencial</option>
          <option>Residencial Premium</option>
          <option>PME</option>
          <option>Corporate</option>
        </select>
        <select
          value={risk}
          onChange={(event) => setRisk(event.target.value)}
          className="h-10 rounded-sm border border-zinc-300 px-3 text-sm outline-none focus:border-[var(--zap-yellow)]"
        >
          <option>Todos os riscos</option>
          <option>Alto</option>
          <option>Medio</option>
          <option>Baixo</option>
        </select>
        <button
          onClick={() => {
            setQuery("");
            setSegment("Todos os segmentos");
            setRisk("Todos os riscos");
          }}
          className="h-10 rounded-sm border border-zinc-300 px-4 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-blue)] shadow-sm"
        >
          Limpar filtros
        </button>
        <button
          onClick={() => exportCustomersCsv(filtered)}
          className="h-10 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-4 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)]"
        >
          Exportar CSV
        </button>
      </div>

      <div className="min-h-0 overflow-hidden rounded-lg bg-[var(--zap-white)] shadow-sm">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b border-zinc-200 text-[10px] uppercase tracking-[0.15em] text-[var(--zap-magenta)]">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Segmento</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Risco</th>
              <th className="px-4 py-3">Receita</th>
              <th className="px-4 py-3">Tempo de casa</th>
              <th className="px-4 py-3">Ultimo contato</th>
              <th className="px-4 py-3">Acao sugerida</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr key={customer.id} className="border-b border-zinc-200 text-sm">
                <td className="px-4 py-3 font-mono text-xs">{customer.id}</td>
                <td className="px-4 py-3 font-semibold">{customer.name}</td>
                <td className="px-4 py-3">{customer.segment}</td>
                <td className="px-4 py-3 font-mono">{customer.score.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex border px-2 py-1 text-[10px] font-black uppercase tracking-[0.1em] ${riskBadge(customer.risk)}`}>
                    {customer.risk}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono">{customer.revenue}</td>
                <td className="px-4 py-3">{customer.tenure}</td>
                <td className="px-4 py-3">{customer.lastContact}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedCustomer(customer)}
                    className="rounded-sm border border-[var(--zap-magenta)] px-2 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--zap-magenta)] hover:bg-[var(--zap-magenta)] hover:text-[var(--zap-white)]"
                  >
                    {customer.action}
                  </button>
                </td>
                <td className="px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--zap-blue)]">
                  {statusById[customer.id] ?? "Pendente"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-5 shadow-lg">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--zap-magenta)]">Acao sugerida</p>
            <h3 className="mt-2 text-lg font-black text-[var(--zap-blue)]">{selectedCustomer.name}</h3>
            <p className="mt-3 text-sm">
              Recomendacao: <strong>{selectedCustomer.action}</strong>
            </p>
            <p className="mt-1 text-sm">Confirma iniciar esta acao para o cliente?</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="h-10 rounded-sm border border-zinc-300 px-4 text-xs font-black uppercase tracking-[0.1em] text-zinc-600"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveAction}
                className="h-10 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-4 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)]"
              >
                Iniciar acao
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
