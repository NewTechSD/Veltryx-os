# OS-FIN-002 — Especificação executável do Financeiro interno (proposta)

Status: DRAFT / DESIGN ONLY  
Data: 2026-12-09  
Parent: RFC-0022 v0.4 (Review), PR #21  
Governança: RFC-0099 v1.1 (Approved — owner-led)  
Dependências bloqueadas: RFC-0020 (Draft), ADR-0006/0007 (Draft), OS-DATA-0001 (BLOCKED)

> Este é um **plano técnico para revisão**, não um IMP aprovado nem autorização para criar módulo financeiro funcional. Não contém valores reais, acesso bancário, login, autorização, banco, migrations, deploy ou alteração de Kernel.

## 1. Resultado pretendido

Construir o Financeiro interno como módulo de negócio que permita ao responsável acompanhar quatro perspectivas separadas:

1. **Entidade jurídica**: CNPJ e patrimônio juridicamente pertencente à entidade.
2. **Operação gerencial**: Veltryx, Açaí Caiçara, RETAS (quando houver mandato), outros negócios autorizados.
3. **Projeto ou produto**: contratos, receitas, despesas e margem de um projeto específico.
4. **Grupo/participações**: visão gerencial comparativa e interesses econômicos, **sem presumir holding constituída** ou participação societária automática.

Cada fato financeiro deve apontar para uma titularidade verificável, um escopo autorizado e um tipo de evento; dashboards nunca devem fundir contas de titulares distintos como se fossem uma única disponibilidade de caixa.

## 2. Ordem de evolução e dependências

| Entrega | Escopo | Natureza | Pré-requisito |
| --- | --- | --- | --- |
| FIN-002A | Modelo de informação, fluxos, matriz de ações, protótipos e casos de teste | Documental, **agora** | RFC-0022 em revisão |
| FIN-002B | Protótipo de apresentação do Admin com dados fictícios explícitos, sem gravar | Código apenas após IMP específico aprovado | revisão de fronteiras do Admin |
| FIN-003 | Regras monetárias puras: valor BRL, taxas, parcelamento, títulos e estados | Código apenas após RFC/IMP aprovados | decisões de domínio e testes |
| FIN-004 | Contas, títulos, caixa, vendas e auditoria duráveis | Código bloqueado | RFC-0020, ADRs, OS-DATA-0001, auth/tenancy |
| FIN-005 | Relatórios gerenciais por operação, DRE, previsões e BI | Após dados confiáveis e autorização | FIN-004 |
| FIN-006 | Patrimônio, participações, intercompany, consolidado com ajustes | Após modelagem jurídica e política de acesso | FIN-004 + revisão específica |
| FIN-007 | Conexões bancárias, fiscal, adquirentes e gateways | Fora do MVP | RFC/ADR e autorizações próprias |

Não confundir a aprovação do Core OS-CORE-001 com aprovação de FIN-003/FIN-004.

## 3. Modelo de domínio candidato — entidades e campos mínimos

**EntityContext** (contexto): `tenantId` validado no servidor, `legalEntityId?`, `operationId`, `projectId?`, `actorId`, `correlationId`. Esses campos **não** podem ser uma autorização derivada de metadados ou do cliente.

**BusinessOperation**: `id`, `displayName`, `legalEntityId?`, `status`, `type` (service, retail, software, investment, other), `effectiveFrom`, `effectiveUntil?`.

**FinancialAccount**: `id`, `operationId`, `legalEntityId?`, `type` (cash, bank-reference, card-clearing, other), `currency`, `active`; não guardar credenciais nem representar saldo bancário verificado sem integração autorizada.

**FinancialEntry**: `id`, `operationId`, `legalEntityId?`, `projectId?`, `direction` (inflow/outflow), `nature` (sale, operating_expense, transfer, capital_contribution, owner_withdrawal, loan, reimbursement, distribution, adjustment), `amountMinor` (BRL centavos inteiros, candidato), `currency`, `occurredAt`, `competenceDate`, `originRef`, `status`, `version`.

**Obligation**: `id`, `kind` (payable/receivable), `counterpartyRef`, `operationId`, `amountMinor`, `currency`, `issueDate`, `dueDate`, `installments`, `status`, `sourceRef`, `version`.

**Settlement**: `id`, `obligationId`, `amountMinor`, `settledAt`, `accountId`, `method`, `idempotencyKey`, `version`; invariantes devem impedir dupla liquidação e liquidação superior ao restante.

**CashSession**: `id`, `operationId`, `startedAt`, `closedAt?`, `openingAmountMinor`, `expectedClosingMinor`, `countedClosingMinor?`, `differenceMinor?`, `actorId`. Relevante para o Açaí, sem presumir caixa físico para todas as operações.

**PaymentChannelReceipt**: `id`, `externalRef?`, `batchId?`, `channel` (cash, pix, debit, credit, other), `grossMinor`, `feeMinor`, `netMinor`, `expectedSettlementDate?`, `operationId`. Não confundir venda, recebimento e liquidação da adquirente.

**OwnershipInterest**: `id`, `subjectRef`, `holderRef`, `kind` (equity/documented_economic_interest), `percentageBasisPoints?`, `effectiveFrom`, `evidenceRef`, `status`. **Não** criar cotas ou direitos por mera exibição de percentual.

**AuditEvent**: `id`, `correlationId`, `operation`, `scope`, `actorRef`, `occurredAt`, `beforeVersion?`, `afterVersion?`, `reason?`; restringir PII/segredos, definir retenção.

Os nomes e atributos são candidatos à revisão; **não** criam novos contratos públicos na RFC-0022.

## 4. Mapa de telas — primeiro painel

| Tela futura | Valor ao responsável | Origem de dados pretendida | Limite de segurança |
| --- | --- | --- | --- |
| **/financeiro** | KPIs por operação; caixa previsto/realizado; obrigações próximas; margem gerencial | Read model financeiro | Não mostrar dados ou números fictícios como reais |
| **/financeiro/operacoes** | Veltryx, Açaí, projetos autorizados; cada um com entidade jurídica associada ou não | Cadastro gerencial | Acesso por operação e entidade |
| **/financeiro/caixa** | Lançamentos, contas, canal de recebimento, conciliação, fechamento | Movimentos e sessões de caixa | Reconciliação e auditoria |
| **/financeiro/titulos** | Contas a pagar/receber, vencimentos, parcelas, liquidação | Obrigações e settlements | Aprovação e versão em operações críticas |
| **/financeiro/projetos** | Receita, custo, margem, recorrências, contratos | Projetos financeiros autorizados | Nunca incluir cliente ou produto de terceiro sem mandato |
| **/financeiro/planejamento** | Orçamento versus realizado, metas, forecast, sazonalidade | Dados históricos + premissas explícitas | Exibir base de cálculo e incertezas |
| **/financeiro/participacoes** | Aportes, direitos econômicos, distribuições, posições | Evidências e eventos de interesse | Separar econômico vs societário |
| **/financeiro/consolidado** | Comparativos do conjunto; ajustes intercompany | Dados por escopo autorizado | Somente agregação legal/gerencial autorizada |

**Primeiro protótipo FIN-002B:** dashboard `/financeiro` com seletor visual da operação (sem autenticação presumida), cards de estado vazios, explicação da origem dos dados e navegação de protótipo explicitamente indisponível. Todos os valores de demonstração devem ser rotulados como fictícios, inclusive acessibilidade e exports; idealmente começar com estado vazio. Sem endpoints para realizar lançamentos ou saldos e sem botão que prometa ação não existente.

## 5. Fluxos essenciais e resultados observáveis

**F-01 — Veltryx, contrato de serviço:** obrigação a receber vinculada a contrato/projeto; parcela prevista; recebimento gera settlement e movimento conciliável; margem gerencial separa receita contratada, faturada e recebida.

**F-02 — Açaí Caiçara, fechamento diário:** abertura do caixa; importação de vendas offline de um lote com IDs estáveis; bruto por canal e taxas; fechamento com conferência de dinheiro físico; diferença registrada, não ocultada.

**F-03 — Pagamento de fornecedor:** título a pagar; autorização; pagamento manual comprovado; settlement com referência a conta; transação de dados e auditoria atômicas.

**F-04 — Aporte ou retirada:** capital, mútuo, transferência e distribuição representam naturezas distintas; nunca contabilizar automaticamente como receita/despesa operacional.

**F-05 — Comparação multioperação:** mesmo intervalo de datas e mesma base de cálculo; agregação rotulada como gerencial; não presumir livre transferência de saldo entre CNPJs.

**F-06 — RETAS:** registrar interesse econômico apenas com fundamento contratual e titularidade verificada; nenhum percentual autoriza acesso a registros financeiros não permitidos.

## 6. Cenários de aceite a transformar em testes

| ID | Entrada | Resultado exigido |
| --- | --- | --- |
| FIN-T01 | R$ 10,01 + R$ 0,02 | 1003 centavos, sem erro binário |
| FIN-T02 | Venda R$ 100,00, taxa cartão R$ 2,50 | bruto 10000, taxa 250, líquido 9750, sem receita extra por repasse |
| FIN-T03 | Obrigação R$ 150,00; liquidação R$ 50,00 | saldo 10000 centavos, status parcial, auditoria |
| FIN-T04 | Tentativa liquidar mais de R$ 100,00 restantes | rejeição, nenhum movimento parcial |
| FIN-T05 | Duas requisições com a mesma idempotencyKey | um efeito financeiro; resposta repetível |
| FIN-T06 | Duas liquidações concorrentes sobre o mesmo saldo | conflito/serialização; sem pagamento em dobro |
| FIN-T07 | Consulta por id de outra operação/empresa não autorizada | acesso negado sem divulgação |
| FIN-T08 | Export/consolidado inclui operação de tenant não autorizado | negação ou exclusão verificável, sem vazamento |
| FIN-T09 | Lote offline importado duas vezes | vendas não duplicadas; conflitos apontados |
| FIN-T10 | Transferência da conta A para B | saída e entrada vinculadas, não contadas como nova receita |
| FIN-T11 | Receita do RETAS sem direito de acesso comprovado | não entra na visão autorizada do responsável |
| FIN-T12 | Cancelamento de título já liquidado | exigir estorno/retificação auditável; proibir exclusão silenciosa |
| FIN-T13 | Saldo indisponível ou fonte ainda não conectada | exibir **sem dados**, nunca inventar zero |
| FIN-T14 | Operação gerencial sem CNPJ próprio | vínculo opcional e ausência de falsa personalidade jurídica |
| FIN-T15 | Falha entre movimento e auditoria | rollback atômico, sem registro incompleto |
| FIN-T16 | Acesso a dados pessoais/credenciais em log | nenhuma credencial ou PII desnecessária presente |

Os exemplos de valores são **ficção de teste**; não são números das empresas reais. T05/T06/T15 e testes E2E cross-tenant exigem a infraestrutura durável aprovada e não podem ser declarados atendidos com o provider em memória.

## 7. Matriz preliminar de papéis e ações

| Ação | Responsável autorizado | Operador financeiro | Consultor/contador externo |
| --- | --- | --- | --- |
| Consultar operação permitida | Proposta: sim | Proposta: escopo designado | Proposta: leitura por concessão |
| Registrar obrigação/despesa | Proposta: sim | Proposta: sim, condicionado | Não por padrão |
| Aprovar liquidação | Proposta: sim | Condicionado a alçada | Não |
| Liquidar/estornar | Condicionado a controle e evidência | Condicionado a autorização | Não |
| Exportar dados | Permitido por finalidade | Condicionado | Por escopo e prazo |
| Alterar participação | Evidência + política específica | Não | Não |
| Consultar consolidado | Apenas escopos autorizados | Não por padrão | Não por padrão |

Papéis não são equivalentes a um mecanismo de autorização implementado. A matriz final depende de RFC-0019, risco, mandato e eventual acumulação de funções em operação individual.

## 8. Decisões abertas e rastreabilidade

- [ ] Validar quais operações são próprias, seus vínculos jurídicos e os direitos sobre dados/receitas.
- [ ] Validar moeda BRL e modelo de precisão, competência, data local e parcelamento.
- [ ] Definir se relatórios de controle financeiro terão caixa, competência ou ambos.
- [ ] Definir política de aprovação/autorização de pagamento e trilha para o responsável único.
- [ ] Deliberar natureza dos interesses no RETAS e excluir dados de terceiros não autorizados.
- [ ] Rever contratos do Kernel e Interface Admin sem introduzir permissão implícita.
- [x] Cross Review técnico documentado para RFC-0022 v0.4 e IMP-FIN-002B v0.3 conforme RFC-0099 v1.1.
- [ ] Obter aprovação específica do proprietário para a RFC/IMP e autorização de código em decisão separada.
- [ ] Desbloquear RFC-0020 / ADR-0006/0007 / OS-DATA-0001 **somente por processo próprio**.

## 9. Orientação para Codex após autorização

Trabalhar em branch própria por entrega, com checkout limpo; respeitar `AGENTS.md`, Architecture Index, Dependency Graph e a RFC aprovada. Não converter o presente documento em permissão para implementar persistência/segurança.

Ordem recomendada: **FIN-002B interface de estado vazio → FIN-003 domínio puro → FIN-004 operações duráveis**. Antes de cada etapa, definir IMP, critérios de aceite, testes e salvaguardas. Sem merge/deploy automático.

## 10. Gate deste documento

- [x] Escopo do Financeiro interno alinhado à RFC-0022 v0.2.
- [x] Telas, entidades candidatas e cenários negativos propostos.
- [x] Limites de Core, administração, estrutura jurídica, dados de terceiros e persistência explícitos.
- [x] Cross Review técnico assistido sobre o recorte documentado sob RFC-0099 v1.1 (sem parecer humano independente).
- [ ] Aprovação específica do proprietário para RFC-0022 e IMP-FIN-002B, mais autorização de implementação separada.
- [ ] Execução de testes de código (nenhum código produzido nesta tarefa).

**Resultado:** `DESIGN_READY_FOR_REVIEW`, não `IMPLEMENTATION_APPROVED`.

## 11. Alinhamento ao parecer consultivo incorporado

A RFC-0022 v0.4 (§§18–20) e o IMP-FIN-002B v0.3 (§§9–12) incorporam integralmente, **em nível documental**, os achados F-01–F-07 do [parecer técnico registrado no PR #21](https://github.com/NewTechSD/Veltryx-os/pull/21#issuecomment-7563548502).

Para esta especificação:
- `FIN-002B` é prévia estática do Admin, não módulo financeiro em funcionamento, autenticação ou acesso à infraestrutura.
- Toda exibição usa **“Sem dados”** em vez de `R$ 0,00` quando não existem registros.
- Rótulos de Veltryx/Açaí não presumem pessoas jurídicas distintas; RETAS/terceiros exigem evidência de titularidade e mandato antes de qualquer dado real.
- Seletor de operação não troca tenant nem amplia permissões; `GroupView` não permite agregação de dados de outros tenants sem decisão específica.
- Critérios negativos detalhados `FIN-PREV-01` a `FIN-PREV-10` devem ser implementados como testes no PR de código futuro, não são considerados executados agora.
- Aprovação normativa e Cross Review humano continuam pendentes; RFC-0020, ADR-0006/0007 e OS-DATA-0001 permanecem nos respectivos estados de bloqueio.

**Fechamento:** `DESIGN_DOCUMENTATION_ALIGNED; IMPLEMENTATION_AND_FORMAL_APPROVAL_PENDING`.

## 12. Estado atual de revisão sob a governança v1.1

O `Cross Review` técnico assistido consta de `docs/audits/OS-FIN-001-CROSS-REVIEW-RFC-0099-V1.1.md`. O projeto tem proprietário humano como decisor final; ChatGPT/Codex apoiam tecnicamente e não se apresentam como segundo revisor humano independente. A dispensa de reviewer externo obrigatório prevista na RFC-0099 v1.1 **não altera os critérios de segurança ou autorizações operacionais**.

O Financeiro em dados reais ainda exige decisões separadas sobre autenticação/autorização, titularidade, persistência e testes de isolamento. A prévia FIN-002B pode ser a primeira implementação somente **após** aprovação específica do proprietário da RFC e do IMP, com execução em branch/PR próprios e sem merge/deploy automáticos.

**Estado:** `DESIGN_REVIEWED; OWNER_APPROVAL_PENDING; FIN-002B_NOT_IMPLEMENTED`.
