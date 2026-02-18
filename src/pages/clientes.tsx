import { Geist, Geist_Mono } from "next/font/google";
import { useState } from "react";
import { TopBar } from "@/components/dashboard/TopBar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { viewLabels } from "@/components/dashboard/data";
import type { ViewKey } from "@/components/dashboard/types";
import { DashboardView } from "@/components/dashboard/views/DashboardView";
import { CustomersView } from "@/components/dashboard/views/CustomersView";
import { SegmentsView } from "@/components/dashboard/views/SegmentsView";
import { FactorsView } from "@/components/dashboard/views/FactorsView";
import { ReportsView } from "@/components/dashboard/views/ReportsView";
import { SettingsView } from "@/components/dashboard/views/SettingsView";
import {
  exportByView,
  generateExecutiveReport,
  generateOperationalReport,
} from "@/components/dashboard/actions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function renderView(view: ViewKey) {
  if (view === "dashboard") return <DashboardView />;
  if (view === "clientes") return <CustomersView />;
  if (view === "segmentos") return <SegmentsView />;
  if (view === "fatores") return <FactorsView />;
  if (view === "relatorios") {
    return (
      <ReportsView
        onGenerateExecutive={generateExecutiveReport}
        onGenerateOperational={generateOperationalReport}
      />
    );
  }
  return <SettingsView />;
}

export default function ClientesPage() {
  const [view, setView] = useState<ViewKey>("dashboard");

  return (
    <div className={`${geistSans.variable} ${geistMono.variable} h-screen overflow-hidden bg-zinc-100 text-[var(--zap-black)]`}>
      <div className="mx-auto h-full w-full max-w-[1400px] p-4">
        <div className="grid h-full overflow-hidden rounded-xl bg-[var(--zap-white)] shadow-sm lg:grid-cols-[260px_1fr]">
          <Sidebar view={view} onChangeView={setView} />
          <section className="flex min-h-0 flex-col">
            <TopBar
              title={viewLabels[view]}
              onFilter={() => setView("clientes")}
              onExport={() => exportByView(view)}
            />
            <main className="min-h-0 flex-1 overflow-hidden p-4">{renderView(view)}</main>
          </section>
        </div>
      </div>
    </div>
  );
}
