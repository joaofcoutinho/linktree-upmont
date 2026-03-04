import { prisma } from "@/lib/prisma";
import Image from "next/image";

export const dynamic = "force-dynamic";

const CATEGORY_COLORS: Record<string, string> = {
  "Para Investir": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "Para Morar": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Corretor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export default async function DashboardPage() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  const total = leads.length;
  const byCategory = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.category] = (acc[l.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <Image
          src="/logo-upmont.png"
          alt="UpMont"
          width={120}
          height={60}
          className="object-contain"
        />
        <div className="h-8 w-px bg-white/10" />
        <div>
          <h1 className="text-lg font-bold text-white">Dashboard de Leads</h1>
          <p className="text-xs text-white/40">UpMont Incorporadora</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
        {/* Cards de resumo */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total de leads" value={total} color="text-white" />
          <StatCard
            label="Para Investir"
            value={byCategory["Para Investir"] ?? 0}
            color="text-emerald-400"
          />
          <StatCard
            label="Para Morar"
            value={byCategory["Para Morar"] ?? 0}
            color="text-blue-400"
          />
          <StatCard
            label="Corretor"
            value={byCategory["Corretor"] ?? 0}
            color="text-amber-400"
          />
        </div>

        {/* Tabela */}
        <div className="rounded-2xl border border-white/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-semibold text-white/80">Todos os leads</h2>
            <span className="text-xs text-white/40">{total} registros</span>
          </div>

          {leads.length === 0 ? (
            <div className="py-20 text-center text-white/30 text-sm">
              Nenhum lead cadastrado ainda.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left">Nome</th>
                    <th className="px-6 py-3 text-left">Telefone</th>
                    <th className="px-6 py-3 text-left">E-mail</th>
                    <th className="px-6 py-3 text-left">Categoria</th>
                    <th className="px-6 py-3 text-left">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, i) => (
                    <tr
                      key={lead.id}
                      className={`border-b border-white/5 hover:bg-white/[0.03] transition ${
                        i % 2 === 0 ? "" : "bg-white/[0.02]"
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-white">
                        {lead.name}
                      </td>
                      <td className="px-6 py-4 text-white/60">
                        <a
                          href={`https://wa.me/55${lead.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-emerald-400 transition"
                        >
                          {lead.phone}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-white/60">
                        <a
                          href={`mailto:${lead.email}`}
                          className="hover:text-[#c9a96e] transition"
                        >
                          {lead.email}
                        </a>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                            CATEGORY_COLORS[lead.category] ??
                            "bg-white/10 text-white/60 border-white/20"
                          }`}
                        >
                          {lead.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white/40 text-xs whitespace-nowrap">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex flex-col gap-1">
      <span className="text-xs text-white/40">{label}</span>
      <span className={`text-3xl font-bold ${color}`}>{value}</span>
    </div>
  );
}
