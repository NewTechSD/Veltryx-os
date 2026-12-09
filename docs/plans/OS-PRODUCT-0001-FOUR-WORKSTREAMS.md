# OS-PRODUCT-0001 — Quatro frentes de desenvolvimento (levantamento e entrega inicial)

**Estado:** `SCOPING / NON-NORMATIVE`  
**Objetivo solicitado:** Core, Financeiro, Painel de Hospedagem e Page Builder no Veltryx OS.  
**Fonte:** árvore e arquivos reais de `main` inspecionados em 2026-12-09.  
**Limite:** isto não aprova RFC/IMP, não altera contratos, não habilita persistência ou produção.

## Levantamento técnico

| Frente | Evidência real na main | Capacidade ainda não estabelecida |
| --- | --- | --- |
| Core | `packages/kernel/src/core/`, `packages/contracts/src/`, `apps/admin/app/status`, `/modules`, `/diagnostics` | Concluir integração/validação conforme IMPs e RFCs aprovadas |
| Financeiro | Sem módulo de negócio financeiro na pasta `modules/` (somente `.gitkeep`) | Domínio financeiro, dados e lançamentos, permissões, auditoria, relatórios, integrações |
| Hospedagem | Admin Shell existente, mas nenhuma aplicação de controle de hospedagem no monorepo identificado | Inventário de clientes/serviços, integrações autorizadas, domínios, DNS, SSL, backup, limites de execução |
| Page Builder | RFC-0007 UI Composition `Frozen`, metadata, renderer dinâmico exclusivamente administrativo | Editor visual, persistência de projetos, publicação, adaptadores de site e controle de versões |

O `README.md` situa a plataforma na OS-CORE-PHASE-01. `docs/IMP-0030-dynamic-admin-shell-navigation-menu-composition.md` (`Approved`) delimita o Admin Shell como **Control Plane** e exclui editor visual, publicação e Runtime Adapters de site. `docs/IMPLEMENTATION-ROADMAP.md` mantém outras etapas em estados distintos; o roadmap não autoriza implementá-las por si só.

## Entrega de código desta branch

- Nova rota **`/workstreams`** na aplicação Admin: visão informativa de quatro áreas.
- Reaproveita o `AppShell` e o status público já disponibilizado pelo Kernel.
- Liga somente para rotas existentes do Admin, sem inventar telas financeiras ou endpoints de hospedagem.
- Não adiciona autenticação, permissões, alteração de navigation metadata, banco, serviços de negócio, credenciais ou deploy.
- É uma tela de **acompanhamento de escopo**, não um Financeiro funcional, painel de servidor funcional ou Page Builder.

## Próximas entregas candidatas, sujeitas aos gates próprios

**CORE-001 — Consolidação de Kernel e Admin:** testes de contrato e integração para status, módulos, metadados e composição existente; preferir pequenas tarefas compatíveis com RFCs/IMPs aprovados. Não atualizar contratos públicos sem RFC.

**FIN-001 — Arquitetura financeira (RFC proposta):** contas e categorias, caixa, recebíveis/pagáveis, regras de imutabilidade e trilha de auditoria, moeda/precisão, papéis/tenant e requisitos legais. A implementação de transações reais depende de persistência durável autorizada; RFC-0020 segue `Draft` e OS-DATA-0001 `BLOCKED`.

**HOST-001 — Arquitetura de painel de hospedagem (RFC proposta):** catálogo de serviços, leitura de estados por adaptador privilegiado, permissões `deny by default`, fronteira de credenciais, operações destrutivas com aprovação explícita, auditoria, restore/rollback, isolamento por cliente/tenant. Nenhuma chamada real à Hetzner, CyberPanel, DNS ou servidores nesta fase.

**BUILDER-001 — Definir editor e entrega de sites:** diferenciar UI Composition universal e editor de autoria, schema de projeto, preview, versões, publicação e adaptadores. Publicação por adapters permanece sujeita à RFC-0008/IMP-0008 e demais requisitos vigentes; não confundir renderer dinâmico do Admin com publisher.

## Sequência proposta

1. Consolidar Kernel/Admin em tarefas implementáveis sob contratos já autorizados.
2. Detalhar as RFCs de Financeiro e Hospedagem, isolando domínio e segurança.
3. Definir a camada de autoria do Builder, reaproveitando metadata/UI Composition e mantendo publicação bloqueada.
4. Só após os respectivos approvals: implementar persistência real e integrações de infraestrutura, com testes negativos, rollback e autorização de ambiente.

## Checks e limites

- Exigir `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` no CI do PR; não declarar aprovação antes de executar.
- Sem merge automático. Sem implantar em produção.
- RFC-0099 continua `Approved`; RFC-0020 `Draft`; ADR-0006/0007 `Draft`; OS-DATA-0001 `BLOCKED`.
- PRs de governança #14/#15/#16 e issues #17/#18 permanecem independentes desta frente de produto.
