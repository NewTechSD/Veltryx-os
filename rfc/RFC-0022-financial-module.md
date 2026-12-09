# RFC-0022: Veltryx Financeiro — Gestão das Empresas, Operações e Participações do Grupo (proposta)

Status: Approved — arquitetura interna aprovada pelo proprietário, sem liberação de dados reais ou produção  
Version: 0.4  
Type: RFC de domínio e arquitetura modular — proposta em revisão  
Owner: Proprietário humano do Veltryx OS (decisão da versão 0.4 registrada)  
Reviewers: Revisão técnica assistida por IA; sem segunda pessoa independente obrigatória sob RFC-0099 v1.1  
Created: 2026-12-09  
Last Updated: 2026-12-09  
Depends On: RFC-0001, RFC-0002, RFC-0003, RFC-0004, RFC-0005, RFC-0006, RFC-0011, RFC-0015, RFC-0019, RFC-0099  
Related To: RFC-0020 (Draft), ADR-0006 (Draft), ADR-0007 (Draft), OS-DATA-0001 (BLOCKED)  
Supersedes: None

> **Objetivo da reformulação:** desenhar o Financeiro primeiro para a gestão interna das operações e participações sob responsabilidade do mantenedor, e **não** como ERP horizontal comercializável. Um produto externo futuro será decisão própria, não pressuposto. A RFC segue `Draft`; não autoriza módulo funcional, processamento de dados financeiros reais, PostgreSQL/Prisma, migrations, acesso bancário, deployment, pagamentos ou aprovações normativas.

## 1. Contexto e unidades acompanhadas

A necessidade imediata é enxergar o dinheiro e os compromissos de **cada operação separadamente** e, quando permitido, obter uma visão gerencial integrada do conjunto. Contextos informados pelo responsável do projeto e que motivam o desenho:

- **Veltryx:** receitas e custos de serviços/projetos de tecnologia, contratos, recorrências e infraestrutura.
- **Açaí Caiçara:** operação de vendas em carrinho, com recebimentos de fim de semana, caixa, estoque/custos e sazonalidade; inicialmente pode existir controle operacional mesmo que a estrutura jurídica esteja em transição.
- **RETAS:** projeto/produto com participações econômicas acordadas; acompanhar custos, aportes, receitas, obrigações e distribuição de resultados separadamente, quando juridicamente cabível.
- **Outros produtos e projetos:** projetos digitais, como o ecossistema REPH, somente se houver titularidade/mandato para administrá-los; não presumir que um cliente/projeto de terceiro faça parte do patrimônio ou do grupo.
- **Veltryx Investimentos e Participações / holding pretendida:** visão de gestão de participações e capital, **sem presumir que uma holding já exista juridicamente**, que todos os negócios pertençam ao mesmo CNPJ ou que haja permissão para movimentar recursos entre eles.

O sistema precisa diferenciar **entidade jurídica (CNPJ)**, **operação gerencial**, **projeto**, **unidade de negócio**, **conta financeira**, **sócio/participação** e **vínculo de propriedade**. Uma única entidade jurídica pode suportar mais de uma operação; operações distintas não passam automaticamente a ser empresas distintas. Uma relação societária proposta ou uma participação econômica contratual não equivale, por si só, a uma participação societária formal.

## 2. Visão de produto e critérios de sucesso

**Visão:** um centro financeiro interno para decidir quanto cada operação vende, gasta, deve, tem a receber, gera de caixa e pode distribuir ou reinvestir, com perspectiva consolidada **quando autorizada e semanticamente adequada**.

Resultados de negócio esperados:

1. Registrar receitas e despesas por operação, projeto e entidade jurídica sem duplicação.
2. Controlar caixa, bancos, cartões/maquininhas, taxas, transferências, contas a pagar e receber.
3. Acompanhar contratos, faturamento, recorrência, inadimplência e rentabilidade por cliente/projeto.
4. Comparar desempenho entre operações e períodos, inclusive feriados, fins de semana e sazonalidade.
5. Administrar orçamento, metas, reservas, compromissos, dívida e cenários de liquidez.
6. Registrar aportes, empréstimos, retiradas, pró-labore, distribuição e participações com sua **natureza jurídica e financeira explícita**, evitando tratamento incorreto como receita/despesa operacional.
7. Exibir resultados gerenciais individuais e consolidados, eliminando transferências internas onde a consolidação fizer sentido.
8. Preservar auditoria, reconciliação e segregação de acesso; não produzir falsa promessa de escrituração oficial.

## 3. Não objetivos e limites

- **Não é**, nesta fase, um ERP multi-cliente para comercialização, marketplace de módulos, banco ou plataforma de pagamentos.
- Não substitui contabilidade formal, assessoramento tributário, apuração fiscal, obrigações acessórias ou demonstrações contábeis certificadas.
- Não executa Pix, boletos, transferências bancárias, crédito, compra/venda de ativos, gestão discricionária de investimentos ou Open Finance sem projeto, autorização e controles separados.
- Não atribui direitos societários, define dividendos legais nem efetiva transferências entre CNPJs por meio da interface.
- Não implica que negócios estejam reunidos sob uma holding constituída nem autoriza acesso aos dados de clientes sem mandato.
- Não oferece persistência financeira real ou controle multi-tenant seguro enquanto RFC-0020, ADRs e execution gate estiverem pendentes.
- Não modifica contratos públicos de Kernel, Runtime, Module System ou `IRepository`; novas capacidades que os alterem exigem seu próprio processo normativo.

## 4. Organização conceitual do grupo

| Conceito | Finalidade | Regra essencial |
| --- | --- | --- |
| `LegalEntity` | Pessoa jurídica real, vinculada ao CNPJ quando aplicável | Identidade jurídica não se confunde com operação nem é inferida |
| `BusinessOperation` | Negócio, carrinho, produto ou unidade gerencial | Pode existir antes de CNPJ próprio; vínculo jurídico explícito |
| `Project` | Contrato, produto, projeto ou centro de resultado | Só integra resultados próprios ou legitimamente administrados |
| `GroupView` | Escopo gerencial para visualizar unidades autorizadas | Não é pessoa jurídica, conta bancária ou tenant universal |
| `OwnershipInterest` | Participação formal ou interesse econômico contratual | Tipo, evidência, vigência, percentuais e titulares registrados |
| `IntercompanyLink` | Relação entre entidades relacionadas | Só existe se juridicamente válida e autorizada |
| `FinancialAccount` | Caixa, banco, cartão ou conta de liquidação registrada | Titular, operação, moeda e saldo conciliável |
| `Counterparty` | Cliente, fornecedor, sócio ou credor | Acesso e dados pessoais limitados ao necessário |

**Exemplo de modelagem, não cadastro confirmado:** Veltryx e Açaí Caiçara podem figurar como duas `BusinessOperation` distintas mesmo que o responsável ainda possua apenas um CNPJ. RETAS pode figurar como projeto/produto e participação econômica; seu enquadramento jurídico deve ser confirmado antes de consolidar patrimônio ou lucros atribuíveis.

**Regra de segurança:** cada dado possui tenant de origem e referência às entidades/operações autorizadas. Uma `GroupView` contém referências autorizadas, nunca copia ou reatribui automaticamente registros de outros tenants. Consolidação cross-tenant, se necessária futuramente, exige política, mandato e RFC própria.

## 5. Domínios funcionais de longo prazo

| Domínio | Capacidades planejadas | Fase |
| --- | --- | --- |
| **Operações e caixa** | Recebimentos, despesas, fluxo diário, caixa por ponto/turno, fechamento, transferência e taxas | MVP |
| **Contas e cobrança** | Contas a pagar/receber, parcelas, recorrência, vencimento, atraso, contratos e cobranças registradas | MVP / expansão |
| **Vendas e canais** | Receita por produto, meio de pagamento, taxas de adquirente, vendas offline importadas com idempotência | MVP / expansão |
| **Projetos e serviços** | Orçamento, custos, receitas, horas, margens, contratos, renovação, MRR/ARR quando aplicável | MVP / expansão |
| **Controladoria** | Centros de custo, DRE gerencial, orçamento versus realizado, indicadores, margem e ponto de equilíbrio | Expansão |
| **Tesouraria** | Contas, saldos, transferências, reservas, aplicações registradas, empréstimos, amortização e previsão de caixa | Expansão |
| **Patrimônio e ativos** | Bens, equipamentos, aquisições, depreciação gerencial e alienação | Expansão |
| **Investimentos e participações** | Aportes, percentuais, custo de aquisição, eventos societários, distribuições, retornos e cenários | Expansão |
| **Gestão do grupo** | Visões individuais, consolidado gerencial, intercompany e eliminações com justificativa | Expansão |
| **Fiscal/contabilidade — interface** | Classificações, documentos de suporte, export para contador e conciliação com contabilidade externa | Posterior |
| **Integrações** | OFX/CSV inicialmente, depois APIs bancárias, gateways, adquirentes e conciliação automática | Posterior |
| **BI e planejamento** | KPIs, previsões, cenários, metas, alertas de caixa, projeção de sazonalidade e relatórios | MVP / expansão |

**MVP é um recorte de entrega**, não uma redução da visão de domínio. As capacidades acima ainda não são contratos nem funcionalidades aprovadas.

## 6. MVP operacional interno — recorte inicial

Priorização sugerida:

1. **Cadastro gerencial:** operações, entidades legais quando conhecidas, projetos, contas e categorias; seleção explícita de operação.
2. **Movimentações manuais e importação offline:** registrar venda, despesa, recebimento, pagamento e ajuste com identificador estável; não executar operações financeiras externas.
3. **Contas a pagar/receber:** títulos, parcelas, recorrência, liquidações parciais, estados e anexos referenciados.
4. **Fluxo de caixa:** previsto/realizado por operação, conta, competência e caixa; alertas de vencimento e saldos.
5. **Painel multioperação:** comparar Veltryx, Açaí Caiçara e projetos próprios sem unificar indevidamente CNPJs, permissões ou contas.
6. **Indicadores:** receita, despesa, margem gerencial, contas vencidas, previsão de caixa, custo por projeto e canal de recebimento.
7. **Auditoria:** ator, operação, versão e reversão; sem acesso a dados de outros tenants.

**Fora do MVP inicial:** pagamento automático, emissão fiscal, contabilidade oficial, integração bancária com credenciais, consolidação societária automática, compras de investimentos ou cálculos tributários definitivos.

**Dependência crítica:** nenhum item com dados reais, autenticação efetiva multi-tenant, saldo confiável ou liquidação durável pode ser liberado antes dos gates de persistência/tenancy aplicáveis. Telas de design e protótipos não são operação financeira.

## 7. Fluxos por operação — cenários de aceitação candidatos

### Veltryx — serviços, projetos e recorrências
- Vincular proposta/contrato, cliente autorizado, projeto, entrada, parcelas, custos e status de recebimento.
- Identificar margem por contrato e previsão de caixa por mês, diferenciando faturado, recebido e previsto.
- Registrar despesa de hospedagem, software ou fornecedor no centro de custo correto, sem integrar servidores no módulo financeiro.

### Açaí Caiçara — vendas de fim de semana e operação sazonal
- Registrar vendas por dia/turno, produto, dinheiro, Pix e cartão; diferenciar valor bruto, taxas e líquido.
- Controlar abertura, fechamento e conferência de caixa, sangria, troco e divergência.
- Importar lote offline com IDs idempotentes e registrar conflitos sem lançar venda duas vezes.
- Produzir resultados por sábado/domingo, feriado, evento, temporada e produto; previsão de margem depende de custo de insumos.

### RETAS e produtos próprios — participações e projetos
- Acompanhar custos e receitas do produto com base no **direito de acesso** ao projeto e nas condições contratuais.
- Representar participação acordada como interesse econômico, sujeita à validação de instrumento, base de cálculo, obrigações e distribuição.
- Registrar separadamente aporte, adiantamento, reembolso, receita de serviço, distribuição de lucros e transferência, conforme natureza efetiva.
- Não lançar automaticamente 100% da receita de RETAS como receita de qualquer outra empresa ou titular.

### Visão do grupo
- Dashboard com filtros por operação, entidade jurídica, projeto e período.
- Visão consolidada gerencial **somente** de registros autorizados e conciliados, com deduplicação/eliminações documentadas.
- Proibir somar transferências internas como novas receitas, misturar caixas de CNPJs ou apresentar patrimônio de terceiros como próprio.
- Mostrar a origem, critérios e limitações de cada consolidado.

## 8. Entidades financeiras e invariantes propostas

| Agregado/registro | Invariante e regras |
| --- | --- |
| `FinancialEntry` | Valor, moeda, natureza, operação, contexto, contraparte e referência; não aceitar `NaN` nem montante ambíguo |
| `Payable` / `Receivable` | Obrigação, documento de origem, parcelas, vencimentos, saldo e estado coerentes |
| `Settlement` | Liquidar parcialmente/totalmente respeitando saldo, concorrência e transação atômica |
| `CashMovement` | Classificar entrada, saída, transferência ou ajuste; não criar receita duplicada em transferência |
| `PaymentChannel` | Forma de recebimento, taxa, valor bruto/líquido e prazo de liquidação |
| `FinancialAccount` | Conta de caixa/banco identificada, titularidade e moeda; nunca tratar como acesso a banco externo |
| `Budget` / `Forecast` | Versão, premissas, período, operação e distinção entre estimado e realizado |
| `OwnershipInterest` | Titularidade, tipo, percentuais, vigência, documentação e método de acompanhamento |
| `IntercompanyMovement` | Dois lados reconciliáveis, eliminação somente gerencial, vínculo jurídico e evidências |
| `AuditRecord` | Append-only quando aprovado, com ator, escopo, correlação, versão e dados minimizados |

**Regras adicionais:**
- Dinheiro em centavos inteiros para BRL **como proposta inicial**; se múltiplas moedas forem exigidas, política de escala e conversão por data devem ser aprovadas. Nunca usar `float` binário como fonte de verdade.
- Competência, vencimento, efetivação e conciliação são instantes/datas diferentes; timestamps UTC e datas locais explícitas.
- Não sobrescrever lançamentos liquidados sem reversão/retificação rastreável.
- Saldo é derivado de movimentos consistentes ou materializado sob invariantes transacionais aprovadas, nunca calculado com confiança sobre armazenamento volátil.
- Todas as escritas precisam de idempotência, controle de versão/conflitos e transações compatíveis com a RFC-0020 quando aprovada.

## 9. Segurança, autorização e privacidade

1. `ExecutionContext` é reconstruído e validado no servidor; tenant, identidade e permissões não são aceitos por declaração do cliente.
2. Uma operação gerencial não fornece acesso automático a todas as empresas vinculadas à mesma pessoa.
3. Controle granular por `tenant + entity + operation + resource`; `default deny` para leituras, gravações, anexos, relatórios, filtros, exports e consolidados.
4. Permissões propostas: `finance.read`, `finance.write`, `finance.settle`, `finance.approve`, `finance.export`, `finance.manageAccounts`, `finance.consolidate`, `finance.manageParticipation`; nomes ainda não aprovados.
5. Separação de criação, aprovação e liquidação quando o risco justificar; exceções em operação individual exigirão regra específica de alçada e trilha auditável, não ausência tácita de controles.
6. Proteção de segredos bancários e dados pessoais; logs, snapshots, monitoramento e exportação não divulgam dados sem autorização.
7. Negativos obrigatórios: IDOR, cross-tenant, cross-entity, export, agregações, acesso a anexos, lote offline duplicado, chamada privilegiada, rollback após falha e manipulação de identificadores.
8. `PersistenceRecordMetadata.tenantId` é descritivo e **não** implementa isolamento de tenants. Produção multi-tenant só após RLS E2E ou alternativa expressamente aprovada por RFC e gates aplicáveis.

## 10. Arquitetura modular e fronteiras

```text
Admin (painéis internos e fluxos de gestão)
  -> Finance UI / API adapters (autorização server-side)
    -> Finance Application (comandos, políticas, leitura)
      -> Finance Domain
           | operações e caixa
           | contas e cobrança
           | projetos e custos
           | orçamento/BI
           | participações e grupo
      -> contratos públicos do Kernel / módulo
      -> ports de dados e integrações
           -> persistence adapter durável [BLOCKED]
           -> provedores externos / bancos [OUT OF SCOPE]
Kernel: identidade, contexto, serviços, eventos, metadados e composição
       não contém regras financeiras de negócio
```

- Financeiro é módulo independente, não parte do Core nem tabela global mutável.
- UI e API usam contratos definidos e permissionamento; não acessam internals do Kernel.
- Conciliar e liquidar dependem de transação durável aprovada e de invariantes de domínio.
- Consolidado gerencial é projeção autorizada e rastreável, não reatribuição de titularidade.
- Integrações com Hospedagem, Page Builder e outros módulos deverão ocorrer por serviços/eventos e contratos aprovados, não por acesso direto ao banco do outro módulo.

## 11. Relatórios e indicadores previstos

- **Operacional:** caixa diário, vendas por canal, bruto/taxas/líquido, títulos vencidos e próximos vencimentos, extratos gerenciais.
- **Projetos:** receita contratada versus recebida, custos diretos, margem, rentabilidade, recorrência, churn quando aplicável.
- **Controladoria:** DRE *gerencial* por operação, categoria e centro de custo; orçamento versus realizado; margem de contribuição; ponto de equilíbrio com premissas.
- **Tesouraria:** previsão de caixa em horizontes selecionados, obrigações, compromissos, concentração de recebíveis, disponibilidade por conta.
- **Grupo:** posição por empresa/operação/projeto, interesse econômico registrado, transferências internas eliminadas segundo regra aprovada, comparativo e consolidado com ressalvas.
- **Participações:** histórico de aportes, distribuição de resultados, direitos econômicos, custo registrado, retornos **gerenciais** e documentação de suporte.

Todo relatório indicará período, escopo, metodologia, base de competência/caixa, moeda, fonte, atualização e limitações. Nenhum relatório se apresentará como demonstração contábil certificada.

## 12. Roadmap proposto

| Etapa | Resultado pretendido | Pré-requisitos |
| --- | --- | --- |
| FIN-A — Descoberta/arquitetura | Confirmar operações, empresas, vínculos, casos de uso, fluxos e Cross Review da RFC-0022 | Pode avançar documentalmente |
| FIN-B — Design de interface | Protótipos e contratos de apresentação sem dados reais ou autenticação presumida | IMP e escopo autorizados |
| FIN-C — Regras puras | Testes de valor, status, classificação, competência, reversões e consolidação abstrata | RFC/IMP aprovadas e revisão aplicável |
| FIN-D — MVP durável | Cadastros, movimentações, títulos, liquidações, contas, caixa e auditoria | RFC-0020 + ADRs + OS-DATA-0001 gates desbloqueados |
| FIN-E — Gestão avançada | Orçamento, controladoria, previsões, participações, consolidação e patrimônio | Revisões de domínio e dados específicos |
| FIN-F — Integrações | OFX/CSV controlado e posteriormente bancos/adquirentes/gateways | Normas de integração, segurança e autorizações próprias |

A ordem define **proposta de execução**, não aprova trabalho de software dependente de normativas.

## 13. Cross Review e contratos relacionados

| Norma/registro | Impacto | Situação |
| --- | --- | --- |
| RFC-0002/0003/0004/0005/0006/0007 | Módulo consome Core, loader, serviços, metadata e UI Composition | Compatibilidade a validar |
| RFC-0011/RFC-0019 | Identidade, tenancy, roles e autorização server-side | Fluxos e escopos a aprovar |
| RFC-0015 | Provider de memória é prova de contrato, nunca contabilidade durável | Mantido |
| RFC-0020/ADR-0006/ADR-0007 | Transações, versionamento, isolamento, migrations e operação | `Draft`, não autorizados |
| RFC-0099 v1.1 | Proprietário decide; Cross Review técnico documentado; segundo revisor humano externo não é obrigatório por padrão | Norma vigente na `main`; decisão específica do proprietário sobre esta RFC ainda pendente |
| OS-DATA-0001 | Bloqueio para execução durável e produção | `BLOCKED` |

O Financeiro não altera `IPersistenceProvider`/`IRepository` por esta RFC e não determina esquema físico, ORM, APIs executáveis ou direitos de acesso existentes.

## 14. Testes e critérios de qualidade propostos

1. **Domínio:** valores e precisão; competência versus caixa; taxas; parcelamento; recorrência; estado de títulos; reversões; relatórios com filtros corretos.
2. **Caixa/vendas offline:** IDs idempotentes por origem/lote, reconciliação de canais e resolução de conflito; nenhuma venda duplicada.
3. **Transações e concorrência:** liquidação parcial concorrente, estorno, transferência entre contas, falhas intermediárias, repetição após timeout, rollback sem saldo parcial.
4. **Multioperação e multiempresa:** impedir soma duplicada, acesso não autorizado e vazamento em consolidados; eliminar intercompany sem criar receita.
5. **Participações:** distinguir participação econômica de participação societária, aportes de receita, empréstimos de distribuição, direito de receber de saldo disponível.
6. **Segurança:** matriz RBAC/ABAC, IDOR, cross-tenant, cross-entity, export e dados sensíveis; RLS E2E ou alternativa aprovada antes de produção multi-tenant.
7. **Operação:** migrations, backup/restore, observabilidade sem credenciais, aderência aos contratos e versionamento.

**Nenhum teste de domínio financeiro foi executado por esta RFC.**

## 15. Perguntas abertas para decisão de negócio

- Quais negócios são legalmente constituídos, quais são operações gerenciais e quais projetos são próprios/de clientes?
- Qual(is) CNPJ(s) e conta(s) devem aparecer inicialmente, e como separar operação de pessoa física e jurídica?
- O sistema administrará somente dados próprios ou também de outras pessoas/empresas mediante autorização?
- Acompanhamento de participações será por acordo econômico, quota societária formal ou ambos?
- Qual o modelo de caixa para Açaí Caiçara: fechamento por dia/turno, estoque/custo e múltiplos canais?
- Quais serão as regras de transferência, aporte, empréstimo, retirada, pró-labore e distribuição?
- Quais são alçadas e poderes de aprovação, responsabilidades e documentos de suporte?
- Qual a política de moeda, competência, anexos, retenção, privacidade e relatórios?
- A gestão do grupo deve oferecer comparativos gerenciais entre operações mesmo quando não houver vínculo societário entre elas? (Sem representar como consolidação contábil.)

Estas perguntas **não são respondidas por suposição** e devem ser resolvidas antes de colocar regras concretas em produção.

## 16. Critérios para sair de Draft

- [ ] Escopo de gestão interna e operações sob responsabilidade formal validados.
- [ ] Vínculos entre operação, CNPJ, projetos e participações definidos sem presumir propriedade.
- [ ] Modelo de caixa, categorias, contas, títulos e precisão monetária validado.
- [ ] Permissões, alçadas, segregação tenant/empresa e casos negativos definidos.
- [x] Matriz de dependências e Cross Review técnico assistido documentados sob RFC-0099 v1.1; revisão **não independente** identificada.
- [ ] Riscos legais, fiscais, financeiros e de privacidade avaliados com apoio competente quando necessário.
- [ ] Decisão expressa do proprietário para esta versão/SHA, com autorrevisão declarada e riscos aceitos; não há requisito padrão de segundo revisor humano.
- [ ] Bloqueios de RFC-0020, ADR-0006/0007 e OS-DATA-0001 preservados até deliberações próprias.

## 17. Decisões propostas, sem aprovação

1. Direcionar o Veltryx Financeiro **prioritariamente à gestão interna** de operações, projetos e participações do responsável, com produto comercial apenas em eventual RFC futura.
2. Separar entidade jurídica, operação gerencial, projeto, interesse econômico e grupo de gestão.
3. Organizar Financeiro como módulo de negócio autônomo, integrado ao Kernel por contratos.
4. Priorizar caixa, vendas, contas a pagar/receber, projetos e dashboards operacionais, mantendo controladoria, tesouraria, investimentos e patrimônio no roadmap completo.
5. Exigir autorização e trilha específica para consolidados, transferências intercompany e dados de projetos de terceiros.
6. Adiar persistência durável, integrações financeiras reais, operações monetárias e produção até os gates correspondentes.

**Esta atualização documental não constitui ratificação, revisão independente, aprovação normativa, autorização de merge, implementação, migration ou deploy.**

## 18. Incorporação do parecer consultivo — 2026-12-09

**Fonte rastreável:** [parecer técnico consultivo F-01 a F-07 do PR #21](https://github.com/NewTechSD/Veltryx-os/pull/21#issuecomment-7563548502), referente ao HEAD `01ff97b30303ff4860c6390b204534aba1df8afc` e à RFC v0.2. A presente v0.3 incorpora os ajustes documentais; **o parecer anterior não é revisão independente da v0.3**.

### 18.1 F-01 — Mandato, independência e lifecycle (P0)

A RFC Owner deverá ser nomeada explicitamente por autoridade competente. Devem constar mandato verificável do Architecture Owner, revisores humanos habilitados, declarações de conflito e seus pareceres sobre **a versão e o commit efetivamente avaliados**, antes de qualquer aprovação. Evidências de autoria do mantenedor ou análises assistidas por IA são identificadas como tais, não como `INDEPENDENT_REVIEW`. Enquanto a ratificação e o Cross Review não estiverem completos, **`Draft` permanece o estado normativo**.

### 18.2 F-02 — Separação entre Control Plane e módulo de negócio (P1)

O FIN-002B é uma **prévia somente apresentacional** no `apps/admin`, para avaliação de layout e estados vazios. Não registra um módulo operacional no Module Loader, não cria domínio financeiro executável, não define API financeira, não faz publicação nem integra contas. Sua eventual implementação exige IMP próprio aprovado e autorização expressa. O Financeiro transacional será um módulo de negócio independente, sujeito a decisões normativas próprias.

### 18.3 F-03 — Titularidade e fontes (P1)

Até confirmação de documentos/mandatos:
- **Veltryx e Açaí Caiçara:** nomes de operações gerenciais para a organização do produto; sem inferir quantos CNPJs existem, titularidade bancária ou autorização para movimentá-los.
- **RETAS:** projeto/produto e interesse econômico potencial; **não presumir** propriedade exclusiva, acesso financeiro, titularidade de receita ou autorização de consolidação.
- **Projetos de terceiros:** apenas quando a relação e os direitos de acesso/gestão estiverem demonstrados.
- **Holding/grupo:** uma visão gerencial proposta, não pessoa jurídica presumidamente constituída; não autoriza agregações entre tenants.

**Matriz obrigatória antes de dados reais:** `operationId`, `legalEntityId?`, `tenantId` validado no servidor, titular autorizado, fundamento documental, fonte, escopo de leitura, escopo de escrita, retenção e vigência. Registros sem evidência não são incorporados a relatórios de propriedade/consolidado.

### 18.4 F-04 — Testes negativos de preview (P1)

O IMP-FIN-002B deverá exigir evidências automatizadas para: ausência de endpoints e server actions financeiros de escrita; ausência de armazenamento financeiro em cookies/localStorage; nenhuma variável de banco ou segredo; nenhum KPI numérico fictício (inclusive `R$ 0,00`); nenhuma navegação ativa para recurso inexistente; nenhum cadastro/tenant ou permissão inferida; responsividade e acessibilidade da tela vazia. **Nenhum teste de implementação foi executado nesta incorporação documental.**

### 18.5 F-05 — Escopo da seleção visual (P1)

Um eventual seletor de operação no protótipo será **somente estado visual local**. Não troca tenant, não concede acesso, não resolve identidade jurídica, não agrega números nem consulta registros. Leitura financeira futura exige autorização confiável server-side por tenant + entidade + operação + recurso, com testes IDOR, relatórios, exports e anexos. `GroupView` permanece conceito gerencial sem acesso implícito a outros tenants.

### 18.6 F-06 — Semântica de estados (P2)

Vocabulário obrigatório da prévia: **“Prévia”**, **“Sem dados”**, **“Operação gerencial”**, **“Entidade jurídica não configurada”**, **“Projetos autorizados”** e **“Nenhuma fonte financeira conectada”**. Não apresentar gráficos inventados, percentual de crescimento sem fonte ou valores monetários fictícios como indicadores reais. Diferenciar explicitamente ausência de dado, erro e indisponibilidade em versões futuras.

### 18.7 F-07 — Evidências, rastreabilidade e fechamento (P2)

A entrega futura deverá registrar branch e SHA, arquivos alterados, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, testes negativos, capturas em resoluções previstas e revisão do diff; sem alegar aprovação por simples CI. O documento de implementação deverá citar esta RFC na **versão vigente ao executar**, bem como a decisão humana e o IMP aprovado.

### 18.8 Resultado da incorporação

| Achado | Ajuste documental | Comprovação/pendência |
| --- | --- | --- |
| F-01 P0 | Regras de mandato, conflito e Cross Review humano | `DOCUMENTED; HUMAN_SIGNOFF_PENDING` |
| F-02 P1 | Control Plane de preview separado do módulo de negócio | `DOCUMENTED; APPROVAL_PENDING` |
| F-03 P1 | Matriz de titularidade e fontes exigida | `DOCUMENTED; BUSINESS_EVIDENCE_PENDING` |
| F-04 P1 | Testes negativos definidos | `SPECIFIED; NOT_EXECUTED` |
| F-05 P1 | Filtro visual sem capacidade de autorização | `DOCUMENTED; SECURITY_REVIEW_PENDING` |
| F-06 P2 | Terminologia e estados vazios padronizados | `DOCUMENTED` |
| F-07 P2 | Evidências e gates de validação definidos | `SPECIFIED; NOT_EXECUTED` |

**Conclusão:** `CONSULTATIVE_FINDINGS_INCORPORATED; RFC_DRAFT; FORMAL_APPROVAL_PENDING`. A incorporação não autoriza implementação, merge, migrations ou deploy.

## 19. Manifestação do responsável — autorização humana de negócio e encaminhamento

**Data:** 2026-12-09. **Origem:** solicitação explícita do responsável pelo projeto nesta conversa: “EU AUTORIZO A FINALIZAR COMO EU SENDO O RESPONSÁVEL PELA AUTORIZAÇÃO HUMANA”. **Atestação:** declaração transmitida pelo usuário; transcrita para o GitHub por assistência de IA, não uma assinatura independente verificada no GitHub.

**Declaração registrada em nome do solicitante, com atribuição explícita:** o responsável manifesta concordância com a orientação **de gestão interna** para o Veltryx Financeiro, com a conclusão das correções documentais F-01–F-07 e com o encaminhamento da RFC-0022 e do IMP-FIN-002B às etapas finais de governança. O signatário informado nas manifestações anteriores do projeto é Breno Henrique da Silva Santos. A verificação independente de identidade/capacidade, quando exigida, permanece fora do alcance desta transcrição.

**Classificação de evidência:** `PROJECT_RESPONSIBLE_SELF_ATTESTATION_RECORDED`; **não** `INDEPENDENT_REVIEW`, **não** ratificação de Architecture Owner e **não** `RFC_APPROVED`. O responsável pode manifestar autorização humana de negócio e consentimento ao encaminhamento, mas isso **não substitui** o Cross Review e as decisões arquiteturais competentes previstas na RFC-0099 (§§4,10–12).

**Decisões resultantes:**
- `BUSINESS_DIRECTION_ENDORSED_BY_PROJECT_RESPONSIBLE`: SIM, como manifestação declarada.
- `DOCUMENTARY_FINDINGS_F01_F07`: INCORPORADOS.
- `HUMAN_INDEPENDENT_CROSS_REVIEW`: PENDENTE, sem pareceres registrados no PR #21 até esta verificação.
- `ARCHITECTURE_OWNER_RATIFICATION`: PENDENTE.
- `RFC_0022_STATUS`: **Draft**, inalterado.
- `FIN_002B_IMPLEMENTATION_AUTHORIZATION`: **NÃO CONCEDIDA NORMATIVAMENTE**; o desejo de avançar não elimina os gates.
- `MERGE_MIGRATIONS_DEPLOY`: NÃO EXECUTAR sem autorização específica e requisitos aplicáveis.

**Resultado:** `PROJECT_RESPONSIBLE_DECLARATION_RECORDED; GOVERNANCE_SIGNOFF_PENDING`.

## 20. Revisão de arquitetura sob RFC-0099 v1.1 — encaminhamento para decisão do proprietário

**Versão:** 0.4 | **Tipo:** `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE` (parecer técnico não independente) | **Status:** `REVIEW — OWNER_DECISION_PENDING`.

Em 2026-12-09 o PR #16 integrou à `main` a emenda da RFC-0099 v1.1, que permite ao proprietário decidir com apoio técnico de IA, sem simular revisão humana independente. Esta seção **substitui prospectivamente os requisitos procedimentais anteriores** registrados nas seções 13, 16, 18 e 19 que pressupunham outro humano ou ratificação externa. Os respectivos registros permanecem preservados como histórico da situação antes da emenda.

### 20.1 Decisão arquitetural proposta (limitada)

**Recomendação para aprovação futura:** reconhecer o **Veltryx Financeiro como módulo de negócio para gestão interna** de operações e participações autorizadas, **sem** aprovação simultânea de APIs, schema, persistência, segurança de produção ou dados reais. A estrutura lógica separa `BusinessOperation`, `LegalEntity`, `Project`, `GroupView` e `OwnershipInterest`, com titularidade e direitos documentais antes de usar valores reais. O protótipo FIN-002B pertence somente ao **Control Plane (`apps/admin`)**, sem módulo carregado, autorização, saldo ou gravação.

### 20.2 Resultado do Cross Review técnico

| Dimensão | Parecer | Limite |
| --- | --- | --- |
| Core/Kernel/Contracts | Compatível sob limites declarados | Não alterar contratos públicos nem inserir regras financeiras no Kernel |
| Runtime/Builder/UI Composition | Compatível | Preview usa `AppShell`, sem permitir runtime de publicação ou montagem de módulo |
| RFC-0011/0019 e tenancy | Condicional | Nenhum `tenantId` ou seletor local confere autorização; dados reais exigem auth e políticas server-side |
| RFC-0015 e persistência | Não habilita durable storage | Provider in-memory não serve como livro financeiro ou isolamento real |
| RFC-0020, ADR-0006/0007, OS-DATA-0001 | **Bloqueados para execução** | Aprovação própria e testes transacionais/segurança antes de FIN-004 |
| Direitos de terceiros, participações e grupos | Condicional | Dados do RETAS e de clientes não entram como patrimônio/receita própria sem evidências e permissão |
| RFC-0099 v1.1 | Processo compatível | Avaliação técnica assistida, risco de autovalidação declarado; decisão final pertence ao proprietário |

A revisão técnica detalhada está em `docs/audits/OS-FIN-001-CROSS-REVIEW-RFC-0099-V1.1.md` na mesma proposta.

### 20.3 Decisões que continuam pendentes

- **Arquitetura:** aprovação expressa desta RFC v0.4 e de seu escopo limitado, pelo proprietário, com SHA/PR identificados.
- **Protótipo FIN-002B:** aprovação específica do IMP e autorização de implementação em branch própria (não inferir da aprovação da RFC).
- **Regras transacionais, acessos e titularidade reais:** novos IMPs e evidências de entidades, mandatos, dinheiro/competência e segregação; não são decididos aqui.
- **Infraestrutura:** RFC-0020, ADRs e OS-DATA-0001 mantêm todos os gates; CI não os desbloqueia.
- **Operação:** merge, migrations e deploy têm autorizações humanas separadas.

O proprietário aprovou a **mudança de governança**; essa aprovação **não se transforma retroativamente** em aprovação desta versão material da RFC-0022. Não declarar `Approved` antes do ato específico.

**Recomendação técnica:** `READY_FOR_OWNER_DECISION_ON_LIMITED_SCOPE`, não `IMPLEMENTATION_AUTHORIZED`.

## 21. Aprovação específica do proprietário da RFC-0022 v0.4

**Data:** 2026-12-09. **Objeto da decisão:** RFC-0022 v0.4, lida em conjunto com IMP-FIN-002B v0.3 e Cross Review técnico assistido (sem independência). **PR/commit examinado antes da decisão:** [PR #21](https://github.com/NewTechSD/Veltryx-os/pull/21), HEAD `447a80f7da5d31d9ea2a7d2be1c363ab0f7df2cd`, CI concluído com sucesso (GitHub Actions run `48396387815`). **Fonte humana:** resposta expressa do usuário proprietário **“aprovo”** à pergunta imediatamente anterior, que especificava estes dois documentos e o início da implementação do preview pelo Codex.

**Decisão transcrita pelo assistente:** `OWNER_APPROVED_RFC_0022_V0_4`. A autorrevisão e o uso de análise por IA são assumidos conforme RFC-0099 v1.1; não existe assinatura independente atribuída a terceiros. Este registro de chat não se faz passar por comentário original da conta GitHub do proprietário.

**Alcance:** aprovar a arquitetura proposta para gestão financeira interna, fronteiras de módulo, distinção operação/entidade/projeto/participações e o roadmap. A aprovação é **limitada a especificação**, não autoriza cadastro ou movimentação financeira real, construção de APIs e persistência, acesso a dados de terceiros, integração bancária, migrations ou deploy. A implementação exclusiva do preview FIN-002B recebe autorização própria transcrita no IMP v0.3.

**Decisões separadas:** merge do PR #21 na `main` ainda **não autorizado** nesta manifestação; deploy/migrations/servidores não autorizados; RFC-0020, ADR-0006/0007 e OS-DATA-0001 seguem pendentes/bloqueados. **Estado da RFC no branch do PR:** `Approved` por declaração do proprietário, com efeitos de integração sujeitos a merge autorizado.
