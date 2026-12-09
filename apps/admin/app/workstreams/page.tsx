import { AppShell } from "../../components/app-shell";
import { getKernelStatusViewModel } from "../../lib/kernel-status";

export const dynamic = "force-dynamic";

const workstreams = [
  {
    id: "core",
    title: "Core",
    stage: "Base existente",
    description:
      "Kernel, contratos, módulos, metadados, UI Composition e diagnósticos já possuem implementações. Acompanhe o estado real pelos snapshots disponíveis.",
    availableLinks: [
      { href: "/", label: "Visão geral do Kernel" },
      { href: "/modules", label: "Sistema de módulos" },
      { href: "/diagnostics", label: "Diagnósticos" }
    ],
    next: "Consolidar os contratos aprovados e ampliar testes de integração."
  },
  {
    id: "finance",
    title: "Financeiro",
    stage: "Planejamento — não implementado",
    description:
      "Área de negócio pretendida: contas a pagar/receber, conciliação, fluxo de caixa e indicadores. Não há lançamento, cobrança ou dados reais nesta tela.",
    availableLinks: [],
    next: "Definir RFC de domínio, autorização, tenancy, auditoria e integração de dados antes do módulo."
  },
  {
    id: "hosting",
    title: "Painel de Hospedagem",
    stage: "Planejamento — não implementado",
    description:
      "Área pretendida para visualizar hospedagens, domínios, certificados, backups e incidentes. Nenhum servidor é consultado ou controlado aqui.",
    availableLinks: [],
    next: "Definir limites de acesso, provedor, ações permitidas e proteção de credenciais antes de integrar infraestrutura."
  },
  {
    id: "builder",
    title: "Page Builder",
    stage: "Fundação existente — editor pendente",
    description:
      "Há contratos de metadados e composição de interface no Kernel e renderização dinâmica no Admin, mas não um editor visual de sites ou publicador.",
    availableLinks: [{ href: "/modules", label: "Consultar fundação de módulos" }],
    next: "Especificar árvore editável, componentes, preview, versões e publicação após RFCs e IMPs apropriadas."
  }
] as const;

export default async function WorkstreamsPage() {
  const status = await getKernelStatusViewModel();

  return (
    <AppShell currentPath="/workstreams" statusLabel={status.statusLabel} generatedAt={status.generatedAt}>
      <section aria-labelledby="workstreams-heading" className="mx-auto w-full max-w-7xl space-y-6">
        <header className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Veltryx OS · Desenvolvimento</p>
          <h1 id="workstreams-heading" className="mt-2 text-3xl font-semibold text-ink">
            Áreas de evolução da plataforma
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            Acompanhe Core, Financeiro, Hospedagem e Page Builder em um único lugar. Esta página
            descreve o planejamento e aponta para telas já existentes; não ativa módulos de negócio,
            permissões, persistência ou recursos de infraestrutura.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {workstreams.map((item) => (
            <article key={item.id} className="flex flex-col rounded-lg border border-line bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
                  {item.stage}
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-muted">{item.description}</p>
              <div className="mt-5 border-t border-line pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Próximo passo</p>
                <p className="mt-2 text-sm leading-6 text-ink">{item.next}</p>
                {item.availableLinks.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.availableLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-100"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-xs font-medium text-zinc-500">Sem ações operacionais disponíveis</p>
                )}
              </div>
            </article>
          ))}
        </div>
        <p role="note" className="text-xs leading-5 text-muted">
          Implementações estruturais exigem RFC/IMP aplicáveis. Persistência durável, migrações,
          ações em produção e integrações reais permanecem sujeitas aos gates de governança.
        </p>
      </section>
    </AppShell>
  );
}
