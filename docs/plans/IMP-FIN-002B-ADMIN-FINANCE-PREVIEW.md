# IMP-FIN-002B — Protótipo do Painel Financeiro Interno (proposta de implementação)

Status: Draft — NOT AUTHORIZED FOR IMPLEMENTATION  
Version: 0.1  
Created: 2026-12-09  
Parent: RFC-0022 v0.2 (Draft), OS-FIN-002-FINANCIAL-MVP-SPEC.md (Draft)  
Governance: RFC-0099 (Approved), AGENTS.md, docs/IMPLEMENTATION-CHECKLIST.md  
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
- [ ] Este IMP revisado e aprovado com registro de autor competente e, quando exigido, Cross Review.
- [ ] Interface estritamente de preview sem dados reais e sem efeitos externos confirmada.
- [ ] Critérios de teste e fronteiras aprovados.
- [ ] Codex recebeu tarefa específica de implementação com autorização efetiva.

**Status de saída:** `READY_FOR_REVIEW — NOT IMPLEMENTATION_APPROVED`.
