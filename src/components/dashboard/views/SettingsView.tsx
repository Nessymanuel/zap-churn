export function SettingsView() {
  return (
    <div className="rounded-lg bg-[var(--zap-white)] p-4 shadow-sm">
      <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[var(--zap-blue)]">Configuracoes da analise</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <label className="text-xs font-bold uppercase tracking-[0.1em]">
          Janela preditiva
          <select className="mt-2 h-10 w-full rounded-sm border border-zinc-300 px-3 text-sm outline-none">
            <option>30 dias</option>
            <option>60 dias</option>
            <option>90 dias</option>
          </select>
        </label>
        <label className="text-xs font-bold uppercase tracking-[0.1em]">
          Atualizacao do modelo
          <select className="mt-2 h-10 w-full rounded-sm border border-zinc-300 px-3 text-sm outline-none">
            <option>Semanal</option>
            <option>Quinzenal</option>
            <option>Mensal</option>
          </select>
        </label>
      </div>
      <button className="mt-4 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-3 py-2 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)]">
        Guardar configuracoes
      </button>
    </div>
  );
}
