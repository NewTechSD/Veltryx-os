/** Static presentation only. No financial data, tenant context or authorization is inferred here. */
export interface FinancePreviewIndicator {
  readonly id: string;
  readonly title: string;
  readonly explanation: string;
}

export interface FinancePreviewOperation {
  readonly id: string;
  readonly name: string;
  readonly description: string;
}

export interface FinancePreviewModel {
  readonly indicators: readonly FinancePreviewIndicator[];
  readonly operations: readonly FinancePreviewOperation[];
  readonly dataState: "unconnected";
}

const INDICATORS: readonly FinancePreviewIndicator[] = Object.freeze([
  Object.freeze({ id: "receitas", title: "Receitas", explanation: "Movimentações e recebimentos por operação." }),
  Object.freeze({ id: "despesas", title: "Despesas", explanation: "Custos e compromissos operacionais." }),
  Object.freeze({ id: "caixa", title: "Saldo de caixa", explanation: "Posição conciliada, quando disponível." }),
  Object.freeze({ id: "vencimentos", title: "Contas vencidas", explanation: "Títulos e obrigações pendentes." }),
  Object.freeze({ id: "projetos", title: "Custos por projeto", explanation: "Custos e margem por projeto autorizado." })
]);

const OPERATIONS: readonly FinancePreviewOperation[] = Object.freeze([
  Object.freeze({
    id: "veltryx",
    name: "Veltryx",
    description: "Operação gerencial de serviços e projetos; vínculo jurídico não configurado."
  }),
  Object.freeze({
    id: "acai-caicara",
    name: "Açaí Caiçara",
    description: "Operação gerencial de vendas, caixa e canais de recebimento."
  }),
  Object.freeze({
    id: "authorized-projects",
    name: "Projetos autorizados",
    description: "Somente projetos com autorização e titularidade verificadas."
  })
]);

const PREVIEW: FinancePreviewModel = Object.freeze({
  indicators: INDICATORS,
  operations: OPERATIONS,
  dataState: "unconnected"
});

export function getFinancePreviewModel(): FinancePreviewModel {
  return PREVIEW;
}
