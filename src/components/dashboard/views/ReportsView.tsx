type ReportsViewProps = {
  onGenerateExecutive: () => void;
  onGenerateOperational: () => void;
};

export function ReportsView({ onGenerateExecutive, onGenerateOperational }: ReportsViewProps) {
  return (
    <div className="grid h-full gap-3 md:grid-cols-2">
      <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
        <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Relatorio executivo</h2>
        <p className="mt-3 text-sm">Resumo mensal de churn, receita em risco e performance por segmento.</p>
        <button
          onClick={onGenerateExecutive}
          className="mt-4 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-3 py-2 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)]"
        >
          Gerar PDF
        </button>
      </article>
      <article className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
        <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Relatorio operacional</h2>
        <p className="mt-3 text-sm">Lista de clientes de alto risco com acao recomendada e prazo de contato.</p>
        <button
          onClick={onGenerateOperational}
          className="mt-4 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-3 py-2 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)]"
        >
          Exportar CSV
        </button>
      </article>
    </div>
  );
}
