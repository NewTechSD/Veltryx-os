# Revisão de compatibilidade — Proposta de governança para mantenedor único

**Resultado:** `ANALYSIS_ONLY — NO APPROVAL`  
**Preparado em:** 2026-12-09  
**Alvo:** `docs/governance/OS-SOLO-MAINTAINER-GOVERNANCE-PROPOSAL.md` no PR #15  
**Referência normativa:** `rfc/RFC-0099-architecture-governance.md` (Approved)

Esta é uma análise documental assistida; **não é Cross Review assinado, parecer independente, ratificação ou decisão de arquitetura**.

## 1. Síntese

O modelo G0–G3 e a trilha de auditoria podem orientar um guia operacional de trabalho individual **apenas se subordinados** às obrigações já existentes. Uma política que autorize o mantenedor a dispensar ou substituir pareceres de RFC por autoavaliação seria uma mudança normativa, exigindo RFC de governança e processo de aprovação compatível com a RFC-0099. O PR #15 já qualifica seus controles como proposta, sem efeito normativo.

**Parecer da análise:** `PROCEED_WITH_DOCUMENTARY_REVIEW; NORMATIVE_CHANGES_REQUIRE_SEPARATE_RFC` — sem autorização de implementação ou merge implícito.

## 2. Matriz de compatibilidade por regra vigente

| Regra vigente | Ponto da proposta | Avaliação documental | Consequência |
| --- | --- | --- | --- |
| RFC-0099 §2 — Architecture First, RFC First, Contract First | §§2, 4, 5 | **Compatível como proposta**, pois G2/G3 remete ao processo vigente | Não permitir que G1 esconda mudança estrutural |
| RFC-0099 §4 — `Draft` não autoriza contratos públicos; `Review` não autoriza produção | §§5, 7, 10 | **Compatível em intenção**; transições não foram executadas | Preservar estados e autorizações separados |
| RFC-0099 §§6, 11 — critérios de RFC e aprovação | §§4, 7, 8 | **Exige nova RFC caso vire exceção normativa** | Nenhum nível G0–G3 dispensa critérios quando aplicáveis |
| RFC-0099 §10 — Ownership e papéis separados | §§1, 3, 7 | **Lacuna a deliberar**: atribuições e acumulação não estão ratificadas/avaliadas | Registrar `SELF_REVIEW`; não declarar independência fictícia |
| RFC-0099 §12 — Cross Review obrigatório | §§4, 7, 8 | **Potencial conflito se autovalidação for considerada substituta** | Cross Review atual permanece exigido; eventual mecanismo substituto só após processo próprio |
| RFC-0099 §16 — auditoria de autor, owner, revisores, status, impactos e datas | §§5, 6 | **Alinhado como procedimento** | Registrar IDs e evidências verificáveis |
| RFC-0099 §§7–9 — breaking changes e compatibilidade | §§4–7 | **Alinhado com ressalva**: classificação deve forçar escalonamento | Sem migração, rollback ou revisão reforçada, parada |
| Registros OS-PHASE-02 — RFC-0020/ADRs/gates | §§8–10 | **Não alterados** | Manter todos os sign-offs `PENDING` e OS-DATA-0001 `BLOCKED` |

As classificações indicam interpretação documental; não são decisões emitidas pelos owners.

## 3. O que pode ser um guia operacional versus uma RFC

### Candidato a guia operacional, subordinado à RFC-0099

- Template de PR e checklist com task, escopo, risco, artefatos e CI.
- Convenções de registro `SELF_REVIEW`, `AI_ASSISTED_ANALYSIS`, `INDEPENDENT_REVIEW`, `NOT_REVIEWED`.
- Inventário de evidências, resultados pendentes, problemas e riscos residuais.
- Tabela G0–G3 **como instrumento de triagem**, nunca como autorização alternativa.
- Checklists de pós-merge, reversibilidade, bugs e documentação.

A utilização formal desses templates ainda requer decisão de processo apropriada. Nenhum template pode autorizar o que a RFC vigente proíbe.

### Exige RFC separada e Cross Review

- Tornar autoavaliação um substituto dos pareceres exigidos.
- Redefinir competência, acumulação e independência dos papéis Architecture Owner, Reviewer ou owner de domínio.
- Criar exceções à obrigação de Cross Review, às condições de aprovação ou ao lifecycle de RFC/ADR.
- Alterar requisitos mandatórios de segurança, tenancy, mudanças públicas ou deploy.
- Estabelecer mecanismo de emergência que modifique governança normativa em vez de simples contenção sob autoridade já existente.

A nova RFC, se proposta, **não pode adquirir aprovação por sua própria regra ainda não aprovada**. Até decisão competente, prevalece a RFC-0099.

## 4. Conflitos e riscos que impedem aprovação automática

1. **Circularidade:** o único autor/decisor não deve equiparar sua declaração a uma revisão independente. É preciso definir mecanismo legítimo de validação da mudança de governança.
2. **Autoridade de nomeação:** a designação de Architecture Owner possui registro GitHub atribuído a `NewTechSD`, mas mantém `GITHUB_ATTESTATION_RECORDED_PENDING_RATIFICATION`.
3. **Segregação de funções:** não há designação válida automática de Architecture Review, Platform Owner, Security Owner ou Operations Owner.
4. **Falsa equivalência:** CI aprovado, relatório de IA ou review checklist preenchido por autor são evidências, não assinaturas independentes.
5. **Riscos de segurança:** G3 não pode ser rebaixado para G1 para contornar RLS, testes negativos, segredos ou aprovação de migrations.

**Recomendação operacional:** preferir revisão externa pontual para segurança, tenancy, contratos públicos e migrações críticas enquanto a governança não definir outro processo legitimamente aprovado.

## 5. Perguntas para decisão futura

- Aceitar G0–G3 como classificação interna não normativa?
- Quais evidências mínimas serão obrigatórias em cada classe, por alteração e por release?
- Como evitar que uma única pessoa classifique um risco de segurança incorretamente sem contrapeso?
- Quem poderá revisar a futura mudança de governança e registrar ausência de conflito?
- Quando contratar revisores externos sob demanda versus pausar o trabalho?
- Qual seria a validade e o processo de revogação de uma exceção aprovada?

Sem respostas rastreáveis, **não** transformar esta proposta em política efetiva.

## 6. Controle de mudanças desta análise

- Documento criado apenas como evidência de compatibilidade no PR #15.
- Nenhum campo de `docs/governance/OS-PHASE-02-REVIEW-SIGNOFF.md` preenchido.
- Nenhum estado de RFC, ADR, gate ou nomeação alterado.
- Nenhum merge, instalação, teste de banco ou deploy executado.

**Estado mantido:** RFC-0099 `Approved`; RFC-0020 `Draft`; ADR-0006/0007 `Draft`; OS-DATA-0001 `BLOCKED`. PR #14 permanece separado e em Draft.

## Fontes do repositório

- `rfc/RFC-0099-architecture-governance.md` §§2, 4, 6–12, 16
- `docs/governance/OS-SOLO-MAINTAINER-GOVERNANCE-PROPOSAL.md` §§1–10
- `docs/governance/OS-PHASE-02-OWNERSHIP-MATRIX.md`
- `docs/governance/OS-PHASE-02-REVIEW-SIGNOFF.md`
- `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md`
