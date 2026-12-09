import type { FinancePreviewModel } from "../../lib/finance/finance-overview-model";

export function FinanceOverview({ model }: Readonly<{ model: FinancePreviewModel }>) {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-6" aria-label="Prévia do painel financeiro">
      <div className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
            Prévia de interface
          </span>
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
            Gestão interna
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl" id="finance-overview-heading">
          Uma visão organizada das suas operações
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted sm:text-base">
          Este espaço reunirá o financeiro de cada operação, projeto e participação autorizada,
          respeitando a distinção entre operação gerencial e entidade jurídica.
        </p>
        <div className="mt-5 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950" role="status">
          <strong>Nenhuma fonte financeira conectada.</strong> Esta prévia não registra, armazena nem
          movimenta dinheiro. Nenhum indicador abaixo representa um saldo real.
        </div>
      </div>

      <section aria-labelledby="finance-indicators-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 id="finance-indicators-heading" className="text-lg font-semibold text-ink sm:text-xl">
              Indicadores financeiros
            </h3>
            <p className="mt-1 text-sm text-muted">Dados serão exibidos após integração segura e autorizada.</p>
          </div>
          <span className="text-xs font-medium text-muted">Estado: {model.dataState === "unconnected" ? "Sem dados" : "Indisponível"}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {model.indicators.map((indicator) => (
            <article className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-sm" key={indicator.id}>
              <h4 className="text-sm font-medium text-muted">{indicator.title}</h4>
              <p className="mt-4 text-xl font-semibold text-ink" aria-label={`${indicator.title}: Sem dados`}>
                Sem dados
              </p>
              <p className="mt-2 text-xs leading-5 text-muted">{indicator.explanation}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <section className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-labelledby="finance-cash-flow">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 id="finance-cash-flow" className="text-lg font-semibold text-ink">Fluxo de caixa</h3>
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">Planejado</span>
          </div>
          <div className="mt-6 flex min-h-48 flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface px-6 py-8 text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl text-muted" aria-hidden="true">
              —
            </div>
            <p className="font-semibold text-ink">Sem dados</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              Entradas, saídas e previsões dependerão de registros duráveis, conciliação e autorização de acesso.
            </p>
          </div>
        </section>

        <section className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-labelledby="finance-operations">
          <h3 id="finance-operations" className="text-lg font-semibold text-ink">Operações gerenciais</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Rótulos de organização, não cadastros financeiros nem entidades jurídicas confirmadas.
          </p>
          <div className="mt-4 space-y-3">
            {model.operations.map((operation) => (
              <article className="rounded-lg border border-line bg-surface p-4" key={operation.id}>
                <h4 className="font-semibold text-ink">{operation.name}</h4>
                <p className="mt-1 text-xs leading-5 text-muted">{operation.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">Entidade jurídica não configurada.</p>
        </section>
      </div>

      <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6" aria-labelledby="finance-next-steps">
        <h3 id="finance-next-steps" className="text-lg font-semibold text-ink">Funcionalidades planejadas</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Estas funções são apenas referências de roadmap e não estão disponíveis nesta prévia.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Recursos futuros não disponíveis">
          {["Configurar operações", "Registrar lançamentos", "Importar vendas offline", "Consolidar resultados"].map((name) => (
            <span className="rounded-md border border-line bg-surface px-3 py-2 text-sm text-muted" key={name}>
              {name} · Planejado
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">
          Visão gerencial planejada não significa holding constituída nem autorização de acesso a dados de terceiros.
        </p>
      </section>
    </section>
  );
}
