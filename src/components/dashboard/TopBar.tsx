type TopBarProps = {
  title: string;
  onFilter: () => void;
  onExport: () => void;
};

export function TopBar({ title, onFilter, onExport }: TopBarProps) {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--zap-magenta)]">Painel</p>
        <h1 className="text-xl font-black text-[var(--zap-blue)]">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onFilter}
          className="h-10 rounded-sm border border-zinc-300 bg-[var(--zap-white)] px-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--zap-blue)] shadow-sm"
        >
          Filtrar
        </button>
        <button
          onClick={onExport}
          className="h-10 rounded-sm border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] px-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--zap-white)] shadow-sm"
        >
          Exportar
        </button>
      </div>
    </header>
  );
}
