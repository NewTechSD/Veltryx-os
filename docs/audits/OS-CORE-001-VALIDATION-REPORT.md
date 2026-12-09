# OS-CORE-001 — Relatório de validação do Core

Data: 2026-12-09

Branch: `test/os-core-001-persistence-contract-regressions`

Referência: PR #20

## Escopo revisado

- RFC-0015 — Persistence & Data Access Contracts.
- RFC-0099 — Architecture Governance.
- IMP-0031 — Persistence Layer + Data Access Contracts.
- Architecture Index, Dependency Graph, Implementation Guide e Implementation Checklist.

O PR altera exclusivamente `packages/kernel/tests/persistence-contract-regressions.test.ts`. Não há alteração de contratos públicos, RFCs, implementação de produção, banco de dados, ORM, driver, SQL ou migrations.

## Evidências de regressão

Os dez testes adicionados verificam:

- rejeição de operações fora do namespace/collection do repositório sem mutar o registro original;
- validação de offset/limit inválidos;
- preservação de versão, dados e metadata após `update` inválido;
- imutabilidade profunda de registros retornados;
- exclusão de payload e metadata de snapshots agregados.

A implementação revisada mantém repositórios isolados por namespace e collection, valida chaves e paginação, clona e congela dados serializáveis e expõe snapshots apenas com contadores e diagnósticos seguros.

## Gates executados

| Gate                  | Resultado                                                               |
| --------------------- | ----------------------------------------------------------------------- |
| Regressão direcionada | Aprovada como parte da suíte completa: 10 testes                        |
| `pnpm typecheck`      | Aprovado: 6 tarefas                                                     |
| `pnpm lint`           | Aprovado: 6 tarefas                                                     |
| `pnpm build`          | Aprovado: 4 tarefas                                                     |
| `pnpm test`           | Aprovado: Kernel 32 arquivos / 416 testes; Admin 9 arquivos / 74 testes |
| `git diff --check`    | Aprovado                                                                |

Os comandos foram executados com `pnpm@9.15.0`, versão declarada no repositório. Dependências foram instaladas por `pnpm install --frozen-lockfile`.

## Problemas e pendências

- Sem falhas de contrato ou regressões identificadas no escopo do PR.
- O build do Admin emite aviso não bloqueante: o Next.js infere como raiz o diretório pai devido a um `package-lock.json` externo ao workspace. O build termina com sucesso. A eventual correção exige decisão fora deste PR (por exemplo, configurar `outputFileTracingRoot` ou retirar o lockfile externo), portanto não foi alterada.
- A instalação inicial no sandbox e o build do Next exigiram permissão ampliada para cache do Corepack, download de dependências bloqueadas e leitura do diretório pai inferido; não houve mudança de código por causa disso.

## Conclusão

O Core está validado para revisão no escopo de OS-CORE-001. Os contratos públicos permanecem preservados e os novos testes reforçam segurança de escopo, imutabilidade e integridade das operações de persistência.
