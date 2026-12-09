# IMP-FIN-002B — Protótipo do Painel Financeiro Interno (proposta de implementação)

Status: Approved — owner-authorized preview implementation only, without merge/deploy  
Version: 0.3  
Created: 2026-12-09  
Parent: RFC-0022 v0.4 (Approved by owner; PR #21 unmerged), OS-FIN-002-FINANCIAL-MVP-SPEC.md (design only)  
Governance: RFC-0099 v1.1 (Approved on main), AGENTS.md, docs/IMPLEMENTATION-CHECKLIST.md  
Related: RFC-0007 (Frozen), IMP-0029 (Approved), IMP-0030 (Approved)  
Blocked: RFC-0020 (Draft), ADR-0006/ADR-0007 (Draft), OS-DATA-0001 (BLOCKED)

## 1. Propósito

Construir, **após autorização de arquitetura e deste IMP**, uma tela de apresentação inicial do Financeiro interno, restrita à aplicação `apps/admin`. A tela deverá permitir revisar a organização visual das operações **sem executar lançamentos, autenticar pessoas, consultar dados bancários, persistir valores ou representar saldos reais**.

A aprovação de IMP-0029/IMP-0030 para o renderer e a navegação do Admin **não aprova por extensão** um módulo financeiro de negócio. RFC-0022 e este IMP precisam completar revisão/decisão próprias sob RFC-0099 antes de implementação.

## 2. Escopo proposto

- Uma página **`/financeiro`** de apresentação, usando exclusivamente `AppShell` existente de `apps/admin/components/app-shell.tsx`.
- Cabeçalho explícito: **“Financeiro — Prévia de interface / sem dados financeiros conectados”**.
- Cards ou seções para Veltryx, Açaí Caiçara e **“Projetos autorizados”** (nunca presumir integração ou permissão ao RETAS ou produtos de terceiros).
- Separador conceitual de **operação gerencial**, **entidade jurídica** e **grupo gerencial**. Qualquer associação de operação a CNPJ aparece como “não configurada” nesta prévia.
- Indicadores identificados como **“Sem dados”**, e nunca R$ 0,00 quando ausência de dados.
- Blocos de visualização vazios: fluxo de caixa, contas a pagar/receber, receita por operação, projetos e participações.
- Painel de próximos recursos com etiquetas “Planejado” sem controles de gravação.
- Links apenas para URLs locais **existentes** e testadas; não alterar navegação por metadados `system/admin-main` nesta entrega.
- Se houver seleção visual da operação, seu efeito é **apenas local no client** ou uma apresentação estática de exemplos, sem alterar tenancy, autenticação, grupo, empresa nem autorização.

## 3. Fora do escopo obrigatório

- Nenhuma pasta `modules/finance` apresentada como módulo carregável/operacional.
- Nenhuma criação ou alteração em `packages/kernel`, `packages/contracts`, Registry, Runtime, Dependency Graph ou protocolos públicos.
- Nenhum `/api/financeiro`, server action financeira, `POST/PATCH/DELETE`, importação bancária, token, credencial ou conexão com serviços externos.
- Nenhum banco, ORM, migration, storage local/cookie persistente ou dados pessoais de clientes.
- Nenhuma geração de DRE, posição patrimonial, consolidado ou retorno de investimento real.
- Nenhum deploy, alteração na Hetzner, CyberPanel, PM2 ou publicação automática.
- Nenhuma suposição de que uma holding está constituída ou de que várias operações equivalem a vários CNPJs.
- Nenhuma alteração em RFC/ADR já aprovadas.

## 4. Mudanças de arquivo candidatas (dependem de autorização)

| Caminho | Alteração |
| --- | --- |
| `apps/admin/app/financeiro/page.tsx` | Página server-side simples, importando `AppShell` e estado público de Kernel somente para header, sem APIs financeiras |
| `apps/admin/components/finance/finance-overview.tsx` | Componentes de estado vazio, escopos gerenciais e avisos explícitos |
| `apps/admin/lib/finance/finance-overview-model.ts` | Constantes estritamente apresentacionais, sem saldos, transações ou fixtures financeiras |
| `apps/admin/lib/finance/finance-overview.test.tsx` | Testes da tela e ausência de valores fictícios aparentando serem reais |
| `docs/implementation/OS-FIN-002B-ADMIN-PREVIEW.md` | Resultado, evidências e limitações reais após execução |

Estes são **caminhos propostos**, não arquivos já existentes.

## 5. Padrão de interface recomendado

### Tela principal
1. Contexto do usuário: **Gestão interna / Prévia**.
2. Status de dados: **Nenhuma fonte financeira conectada**.
3. Operações: Veltryx, Açaí Caiçara, Projetos autorizados, com subtítulo explicando que operação não se confunde com CNPJ.
4. Resumo: receitas, despesas, saldo de caixa, contas vencidas, custos de projeto — todos com texto “Sem dados”.
5. Área de fluxo de caixa: estado vazio e explicação “Depende de registros financeiros duráveis e autorizados”.
6. Ações futuras: **Configurar operações**, **Registrar lançamento**, **Importar vendas**, **Consolidar** como rótulos de roadmap, nunca botões funcionais ou placeholders clicáveis.
7. Aviso: “Esta prévia não registra, armazena nem movimenta dinheiro”.

### Regras de acessibilidade
- Um `h1` descritivo.
- Ordem hierárquica de títulos, foco visível nos links reais, textos distintos de cor.
- Estados vazios acessíveis por texto e sem números inventados.
- Layout funcional em 320/390/768/1366 pixels, sem overflow horizontal.
- Respeitar configurações do Admin; não criar design system concorrente.

## 6. Aceitação — checklist técnico para Codex

- [ ] `/financeiro` renderiza sem chamadas a APIs financeiras, sem criar registros e sem erro.
- [ ] Página usa `AppShell` e mantém status do Kernel pelos contratos existentes.
- [ ] Todos os KPIs mostram “Sem dados”, não `0`, `0,00` ou dados financeiros artificiais.
- [ ] Nenhuma entidade é descrita como CNPJ/holding existente sem evidência.
- [ ] RETAS e dados de terceiros não são exibidos como dados próprios.
- [ ] Navegação habilitada apenas para rotas locais existentes.
- [ ] Botões indisponíveis não anunciam ações reais ou são omitidos.
- [ ] Nenhuma referência a `DATABASE_URL`, Prisma, `pg`, banco, ORM ou token secreto no novo código.
- [ ] Nenhum endpoint de escrita, cookie de tenancy ou armazenamento financeiro adicionado.
- [ ] Testes de renderização, acessibilidade básica e negativos concluídos.
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` aprovados.
- [ ] Relatório de implementação, capturas e diff final revisados.

## 7. Procedimento de execução — somente depois da aprovação

1. Criar branch própria a partir da `main` atualizada, limpa, sem alterar PR #21 (RFC documental).
2. Executar leitura de `AGENTS.md`, `docs/architecture-index.md`, RFC-0099, RFC-0022 e este IMP, e verificar `docs/IMPLEMENTATION-CHECKLIST.md`.
3. Implementar apenas os arquivos autorizados, sem alterar domínio financeiro nem infraestrutura.
4. Executar testes, lint, typecheck e build; inspecionar interface desktop/mobile.
5. Criar relatório de evidências e PR **Draft** para revisão.
6. Não realizar merge/deploy/migrations sem autorização expressa independente.

## 8. Gate de revisão/decisão

- [ ] RFC-0022 revisada e aprovada formalmente sob RFC-0099.
- [x] Cross Review técnico assistido documentado conforme RFC-0099 v1.1, sem alegação de independência.
- [ ] Este IMP aprovado por decisão expressa do proprietário para versão/SHA final.
- [ ] Interface estritamente de preview sem dados reais e sem efeitos externos confirmada.
- [ ] Critérios de teste e fronteiras aprovados.
- [ ] Codex recebeu tarefa específica de implementação com autorização efetiva.

**Status de saída:** `READY_FOR_REVIEW — NOT IMPLEMENTATION_APPROVED`.

## 9. Correções incorporadas do parecer F-01–F-07

Origem: [parecer consultivo do PR #21](https://github.com/NewTechSD/Veltryx-os/pull/21#issuecomment-7563548502), sobre a versão 0.1. Os ajustes foram incorporados nas versões posteriores; este IMP v0.3 está em `Review` sob RFC-0099 v1.1, sem parecer humano independente.

### 9.1 F-01 — Autoridade e aprovação

O proprietário é a autoridade humana final, acumulando papéis de decisão e revisão conforme a RFC-0099 v1.1. O Cross Review técnico assistido foi documentado sem alegar independência. Registrar versão/SHA, conflito de autorrevisão, riscos e a **decisão específica do proprietário** antes de declarar `Approved`.

**Estado:** `TECHNICAL_REVIEW_DOCUMENTED / OWNER_APPROVAL_PENDING`.

### 9.2 F-02 — Limite da prévia do Admin

A rota `/financeiro` proposta é uma página informativa do **Control Plane**, não um módulo de negócio carregado, não um `FinanceService`, não um runtime de publicação e não substitui o futuro módulo Financeiro. Código em `apps/admin` não pode criar implicitamente serviços, recursos ou contratos de domínio. Qualquer alteração a fronteiras públicas requer decisão arquitetural separada.

**Estado:** `DOCUMENTED / IMPLEMENTATION_PENDING`.

### 9.3 F-03 — Fontes, operações e titularidade

Em um protótipo, Veltryx e Açaí Caiçara são **rótulos de operação gerencial**; não exibir CNPJ ou titulares bancários presumidos. RETAS não entra como ativo próprio ou fonte de receitas sem mandato e evidência; usar apenas a categoria neutra **“Projetos autorizados”**. Grupo/holding aparece apenas como **“Visão gerencial planejada”**, não como holding formal constituída.

A matriz da RFC-0022 §18.3 deverá ser revisada e autorizada antes de qualquer uso de dados reais. **Estado:** `BUSINESS_EVIDENCE_PENDING`.

### 9.4 F-04 — Testes negativos obrigatórios e evidências

| ID | Verificação | Critério de aceite |
| --- | --- | --- |
| FIN-PREV-01 | Renderizar `/financeiro` | Renderiza dentro do `AppShell`, com `h1` e status do Kernel pelo contrato público |
| FIN-PREV-02 | Dados não conectados | Todos indicadores como **“Sem dados”**, nenhuma quantia, crescimento, série, saldo ou total fictício |
| FIN-PREV-03 | Escritas/APIs | Nenhum novo endpoint financeiro, server action financeira ou `POST/PATCH/PUT/DELETE` para Financeiro |
| FIN-PREV-04 | Armazenamento | Nenhum cookie, `localStorage`/`sessionStorage` ou persistência financeira |
| FIN-PREV-05 | Autorização | Nenhum tenant, CNPJ, permissão ou acesso real inferido do filtro visual |
| FIN-PREV-06 | Links e affordances | Somente links internos para rotas comprovadamente existentes; ações planejadas não clicáveis |
| FIN-PREV-07 | Sigilo/dependência | Nenhum ORM, `DATABASE_URL`, token, driver ou serviço bancário introduzido |
| FIN-PREV-08 | Titularidade | Sem dados/receita/percentual atribuídos automaticamente a RETAS ou projeto de terceiro |
| FIN-PREV-09 | Responsividade | Verificar visual/overflow em 320, 390, 768 e 1366 pixels; foco e contraste legíveis |
| FIN-PREV-10 | Regressão | `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` passam |

Testes automatizados devem cobrir asserções de conteúdo e de ausência; inspeção de código/diff complementa verificações que não podem ser demonstradas só por renderização. O protocolo de execução deve arquivar comandos, SHA e resultados. **Estado:** `SPECIFIED / NOT_EXECUTED`.

### 9.5 F-05 — Seleção visual não é autorização

A prévia pode renderizar nomes de operações ou destacar uma seleção local estática, **sem** trocar `ExecutionContext`, tenant, workspace, empresa, papel ou autorização. Não executar fetch de dados financeiros, nem assumir que o usuário possui acesso a cada operação. Leitura real futura exige gates de segurança, políticas server-side e testes negativos de IDOR/cross-tenant/cross-company. **Estado:** `DOCUMENTED / SECURITY_REVIEW_PENDING`.

### 9.6 F-06 — Vocabulário e zero enganoso

Utilizar `Prévia`, `Sem dados`, `Operação gerencial`, `Entidade jurídica não configurada`, `Projetos autorizados` e `Nenhuma fonte financeira conectada`. Onde o estado é ausência de informação, nunca representar como `R$ 0,00`, `0%` ou gráfico com dados inventados. Não usar badge **“Online”** como evidência de um serviço Financeiro funcionando. **Estado:** `DOCUMENTED`.

### 9.7 F-07 — Relatório, revisão e fechamento

Ao executar o IMP já aprovado, gerar relatório `OS-FIN-002B-ADMIN-PREVIEW.md` com SHA, escopo e `git diff --check`, versões, logs de validação, testes negativos, verificação responsiva, limitações e capturas. Abrir PR de código próprio, distinto do PR documental #21, em Draft. Code review, merge e eventual deploy exigirão autorizações separadas. **Estado:** `SPECIFIED / NOT_EXECUTED`.

## 10. Quadro de fechamento documental e gates remanescentes

| Item | Resultado |
| --- | --- |
| F-01–F-07 registrados no IMP | `DONE — DOCUMENTARY` |
| RFC-0022 v0.4 e critérios compatíveis | `TECHNICAL_REVIEW_COMPLETED` |
| Revisão humana externa obrigatória | `NOT_REQUIRED_BY_RFC-0099_V1.1` |
| Decisão de aprovar RFC-0022 e este IMP | `PENDING` |
| Implementação de `/financeiro` | `NOT_STARTED` |
| Testes de aplicação FIN-PREV-01–10 | `NOT_EXECUTED` |
| Banco, migrações e produção | `BLOCKED` |

**Decisão atual:** `DOCUMENTARY_FINDINGS_CLOSED; FORMAL_APPROVAL_PENDING; NOT_IMPLEMENTATION_APPROVED`. Nenhum desbloqueio pode ser inferido a partir deste registro.

## 11. Registro de autorização humana do responsável pelo projeto

Em 2026-12-09 o usuário solicitante declarou expressamente: **“EU AUTORIZO A FINALIZAR COMO EU SENDO O RESPONSÁVEL PELA AUTORIZAÇÃO HUMANA”**. A assistência de IA registra essa autodeclaração em nome do responsável para rastreabilidade da **validação da direção de negócio** do Financeiro interno, conforme RFC-0022 §19.

- `PROJECT_RESPONSIBLE_BUSINESS_ENDORSEMENT`: `RECORDED_FROM_CHAT`.
- `F01_F07_DOCUMENTATION`: `INCORPORATED`.
- `HUMAN_INDEPENDENT_CROSS_REVIEW`: `NOT_REQUIRED_BY_RFC-0099_V1.1`.
- `FORMAL_ARCHITECTURAL_APPROVAL`: `PENDING`.
- `FIN_002B_STATUS`: `Review — OWNER_DECISION_PENDING; NOT_AUTHORIZED_FOR_IMPLEMENTATION`.
- `MERGE_DEPLOY_MIGRATIONS`: `NOT_AUTHORIZED_BY_THIS_RECORD`.

Este registro não afirma que o responsável submeteu uma revisão independente ou que a identidade foi comprovada por assinatura digital externa. A RFC-0099 v1.1 vigente permite revisão técnica com apoio de IA e aprovação do proprietário; não há obrigação genérica de reviewer humano externo. A documentação está pronta para decisão específica de arquitetura e implementação, mas não há autorização automática de código.

## 12. Compatibilização da aprovação com RFC-0099 v1.1 — FIN-002B

**Tipo de revisão concluída:** `OWNER_REVIEW_PREPARATION_WITH_AI_ASSISTANCE`; artefato `docs/audits/OS-FIN-001-CROSS-REVIEW-RFC-0099-V1.1.md`. Não há revisor humano externo obrigatório por padrão segundo a emenda normativa vigente na `main`, nem foi produzido parecer de terceiro. Os requisitos históricos em §§8–11 foram escritos antes da emenda e permanecem somente como rastreabilidade onde exigiam revisão externa ou ratificação por outros.

### 12.1 Limite de decisão

Este IMP v0.3 está **em Review** para deliberação do proprietário. A aprovação expressa da **RFC-0022 v0.4** deve preceder a aprovação deste IMP. Após isso, a implementação poderá ser autorizada **explicitamente**, limitada a `apps/admin`, sem gravações, valores financeiros reais, login financeiro, tenant funcional, APIs, endpoints mutativos, banco, migrações ou deploy.

O proprietário poderá acumular os papéis de projeto, Architecture Owner e RFC Owner; se revisar o próprio documento com apoio de IA, registrar `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE`, não `INDEPENDENT_HUMAN_REVIEW`.

### 12.2 Decisão esperada do proprietário

Objeto exato: **aprovar a RFC-0022 v0.4 (somente arquitetura interna) e o IMP-FIN-002B v0.3 (somente prévia de interface sem dados reais), e autorizar Codex a implementar em branch/PR Draft separados, sem merge, migrations, deploy ou servidores**.

Essa decisão pode ser dada em uma única manifestação expressa, mas deve identificar que a aprovação do documento e a autorização de implementação são ações distintas. Registrar SHA final do PR de referência no ato da decisão. A autorização **não** desbloqueia FIN-004, backend financeiro ou cadastro de negócios reais.

### 12.3 Critérios técnicos que não devem ser atenuados

1. O FIN-002B deve ser **visualmente coerente** com o Admin existente e reutilizar o `AppShell`.
2. Todos os valores devem permanecer **“Sem dados”**, sem mascarar ausência de registros com zero.
3. Nenhuma identidade de negócio ou dados de terceiros são presumidos a partir de rótulos.
4. Nenhum filtro visual equivale a autenticação/tenancy ou autoriza leitura/gravação.
5. As dez verificações `FIN-PREV-01` a `FIN-PREV-10`, incluindo ausência de APIs, storage e links falsos, serão executadas **somente após autorização de código**, sem declarar testes já concluídos.
6. Relatório, diff, testes, CI e revisão técnica do PR de implementação precedem **outra autorização humana para merge**.

**Status final deste plano:** `TECHNICALLY_REVIEWED; OWNER_DECISION_PENDING; IMPLEMENTATION_NOT_AUTHORIZED`.

## 13. Aprovação específica do proprietário e autorização de implementação — 2026-12-09

**Objeto aprovado:** IMP-FIN-002B v0.3, com os critérios FIN-PREV-01 a FIN-PREV-10 e as fronteiras de `apps/admin`. **Base analisada:** PR #21 HEAD anterior `447a80f7da5d31d9ea2a7d2be1c363ab0f7df2cd`, CI `48396387815` em `success`, Cross Review técnico assistido registrado em `docs/audits/OS-FIN-001-CROSS-REVIEW-RFC-0099-V1.1.md`.

O proprietário respondeu expressamente **“aprovo”** à pergunta que solicitava (1) aprovação da RFC-0022 v0.4, (2) aprovação do IMP-FIN-002B v0.3 e (3) autorização para iniciar a implementação da primeira interface pelo Codex, **sem dados reais, banco, migrations, merge ou deploy**.

**Registro do ato humano transcrito por IA:** `OWNER_APPROVED_IMP_FIN_002B_V0_3` e `OWNER_AUTHORIZED_PREVIEW_IMPLEMENTATION_ONLY`. A autorrevisão é identificada como `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE`, sem revisão independente fictícia. O usuário não publicou diretamente este texto via conta GitHub, e a transcrição não é apresentada como assinatura GitHub pessoal.

**Pode executar:** em branch separada, criar exclusivamente a rota de preview `/financeiro` no Admin, componentes de UI, constantes apresentacionais sem valores monetários, testes e relatório. Abrir PR **Draft** de implementação para revisão, sem integrá-lo à `main`.

**Não pode executar:** alterações em Kernel/Contracts, APIs financeiras reais, permissões ou tenancy, dados financeiros reais, banco de dados, ORM, migrations, deploy, alterações em servidor, pagamentos, integração de bancos ou merge de qualquer PR.

**Gate de pós-implementação:** exigir `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, testes de ausência de gravações e valores fabricados, relatório técnico e posterior autorização **independente de merge**. A autorização de implementação **não desbloqueia** RFC-0020/ADR-0006/0007/OS-DATA-0001.

**Estado:** `APPROVED_FOR_PREVIEW_IMPLEMENTATION_ONLY; NO_MERGE_OR_DEPLOY`.
