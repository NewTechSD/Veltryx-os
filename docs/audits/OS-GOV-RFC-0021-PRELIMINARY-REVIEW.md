# RFC-0021 — Revisão documental preliminar e lacunas

**Data:** 2026-12-09  
**Documento analisado:** `rfc/RFC-0021-solo-maintainer-governance.md`, v0.1, `Draft`  
**Base normativa:** `rfc/RFC-0099-architecture-governance.md`, `Approved`  
**Resultado:** `DOCUMENTARY_REVIEW_ONLY — CHANGES_REQUIRED_FOR_FORMAL_REVIEW`

> Este documento registra verificação documental assistida. Não é parecer humano, aprovação, Cross Review concluído, ratificação nem autorização de implementação. O CI do PR apenas demonstra os checks automatizados executados.

## 1. Pontos que a proposta já cobre

| Critério da RFC-0099 | Evidência na RFC-0021 | Observação |
| --- | --- | --- |
| Objetivo e não objetivos (§11) | §§2–4 | Delimitados, inclusive proibição de liberação de OS-DATA-0001 |
| Impacto em ownership (§10) | §§1, 6, 10 | Diferencia autor, Architecture Owner, reviewer e IA |
| Compatibilidade e dependências (§§11–13) | §§5, 10, 16 | Relaciona RFC-0099, RFC-0019, RFC-0020 e ADRs |
| Riscos e alternativas (§§11, 15) | §§13, 15 | Aponta autovalidação e custo de revisores externos |
| Diagrama (§11) | §2 | Fluxo básico de decisões e gates |
| Auditoria (§16) | §§8–9 | Campo para identidade, mudanças, evidências e aprovações |
| Segurança, tenancy e operações (§11) | §§7, 9–10, 15 | Gates existentes preservados como limitação |

Estas observações são **achados de leitura**, não aceite de conformidade por um Architecture Reviewer.

## 2. Lacunas para entrada futura em Review formal

| Prioridade | Pendência | Encaminhamento sugerido |
| --- | --- | --- |
| P0 | **Ciclo de aprovação da própria governança** ainda não resolvido; §§10, 14–15 descrevem o problema, não definem autoridade legitimada | Obter decisão/documento de competência e mecanismo de Cross Review verificável **fora** da nova RFC; não usá-la para se aprovar |
| P0 | **Reviewers reais ausentes**, sem mandato, conflito analisado ou sign-off | Identificar responsáveis e colher manifestações datadas com referência permanente; não criar nomes nem declarar independência implícita |
| P0 | Designação de Architecture Owner ainda `GITHUB_ATTESTATION_RECORDED_PENDING_RATIFICATION` | Concluir a corroboração e ratificação no fluxo próprio, antes de depender da autoridade do cargo |
| P1 | **Natureza normativa do resultado** ainda ambígua: parte do texto propõe somente um guia operacional, parte descreve eventual exceção de revisão | Registrar decisão explícita sobre uma RFC **aditiva e subordinada** versus uma emenda normativa da RFC-0099, incluindo seção de impacto e regra de precedência |
| P1 | **Plano de rollout** não define duração de piloto, ponto de revisão, responsável por medição, reversão e desativação de regras | Definir marcos e critérios verificáveis antes de aprovação |
| P1 | **Matriz de compatibilidade** ainda é declaratória; falta análise assinada contra contratos e RFCs relacionadas | Registrar revisão cruzada com decisões de compatibilidade, riscos aceitos e referência |
| P2 | **Qualidade dos controles G0–G3** exige critérios verificáveis de reclassificação e exemplos limítrofes | Incluir casos de teste do processo: documentação sem efeito, alteração interna com impacto externo, risco de tenancy, mudança urgente |
| P2 | **Métrica de auditoria** não indica periodicidade, quem confere registros nem o processo para corrigir dados incompletos | Especificar revisão amostral e tratamento de pendências, sem alegar que auditoria automatizada substitui parecer humano |

P0 é bloqueante para qualquer intenção de conferir efeito normativo à RFC-0021. Nenhum item fica resolvido pelo simples merge do PR.

## 3. Decisão de escopo a esclarecer

O caminho de menor alteração da RFC-0099 é usar a classificação G0–G3 e os formulários de evidências como **guia operacional subordinado**. Esse caminho **não reduz** as obrigações de revisão de RFCs existentes.

Se a intenção for **mudar** a exigência de Cross Review, ou permitir que um mesmo autor emita pareceres antes reservados a revisores distintos, isso exige discussão explícita sobre alteração normativa, impactos em RFC-0099 e aprovação independente suficiente sob a regra hoje vigente.

A RFC-0021 **não pode funcionar como sua própria autorização**.

## 4. Próxima sequência de trabalho sugerida

1. Resolver no texto da RFC-0021 a ambiguidade entre procedimento de auditoria e mudança das competências normativas.
2. Produzir anexo de exemplos G0–G3 e checagem de conflitos sem alterar nenhum status.
3. Solicitar revisão humana do modelo de governança, da competência para aprovação e da análise de compatibilidade.
4. Registrar manifestações no fluxo de governança; somente então avaliar transição `Draft → Review` e possível aprovação futura, conforme RFC-0099.

## 5. Estado preservado

- RFC-0021: `Draft`; PR #16: `Draft`.
- RFC-0099: `Approved`, inalterada.
- RFC-0020 e ADR-0006/0007: `Draft`, sem sign-offs novos.
- OS-DATA-0001: `BLOCKED`, sem PostgreSQL/Prisma, migrations, implementação ou deploy.
- PRs #14 e #15: trilhas de revisão documental separadas, sem efeito normativo.
