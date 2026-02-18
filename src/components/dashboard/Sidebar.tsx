import Image from "next/image";
import Link from "next/link";
import { MenuButton } from "./MenuButton";
import type { ViewKey } from "./types";

type SidebarProps = {
  view: ViewKey;
  onChangeView: (view: ViewKey) => void;
};

export function Sidebar({ view, onChangeView }: SidebarProps) {
  return (
    <aside className="flex min-h-0 flex-col border-r border-zinc-200 p-4">
      <Image src="/zapchurn-logo.png" alt="Logo ZAP Churn" width={150} height={42} className="mb-5" />

      <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--zap-magenta)]">Geral</p>
      <div className="space-y-2">
        <MenuButton active={view === "dashboard"} label="Dashboard" onClick={() => onChangeView("dashboard")} />
        <MenuButton active={view === "clientes"} label="Clientes" onClick={() => onChangeView("clientes")} />
        <MenuButton active={view === "segmentos"} label="Segmentos" onClick={() => onChangeView("segmentos")} />
      </div>

      <p className="mb-2 mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--zap-magenta)]">Analise</p>
      <div className="space-y-2">
        <MenuButton active={view === "fatores"} label="Fatores" onClick={() => onChangeView("fatores")} />
        <MenuButton active={view === "relatorios"} label="Relatorios" onClick={() => onChangeView("relatorios")} />
        <MenuButton active={view === "configuracoes"} label="Configuracoes" onClick={() => onChangeView("configuracoes")} />
      </div>

      <div className="mt-auto rounded-lg bg-zinc-50 p-3 shadow-sm">
        <p className="text-[10px] uppercase tracking-[0.1em] text-[var(--zap-magenta)]">Utilizador</p>
        <p className="mt-1 text-sm font-bold text-[var(--zap-blue)]">Marketing Team</p>
        <p className="text-xs">analise.churn@zap.co.ao</p>
        <Link
          href="/"
          className="mt-3 inline-flex w-full items-center justify-center rounded-sm border border-zinc-300 bg-[var(--zap-white)] px-3 py-2 text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-blue)] hover:bg-[var(--zap-blue)] hover:text-[var(--zap-white)] shadow-sm"
        >
          Sair
        </Link>
      </div>
    </aside>
  );
}
