# Proposta — Governança auditável para mantenedor único do Veltryx OS

**Status:** `PROPOSED — NOT APPROVED`  
**Data de preparação:** 2026-12-09  
**Tipo:** proposta de processo para discussão; **não** altera a RFC-0099 vigente  
**Aplicação:** Veltryx OS, projeto atualmente desenvolvido por uma única pessoa  
**Decisão pendente:** se e como o processo poderá ser incorporado à governança mediante RFC específica e Cross Review

## 1. Contexto e problema

O responsável declarou conduzir e desenvolver sozinho o Veltryx OS. O registro de autodesignação como Architecture Owner está na `main`, em `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md`, com status `GITHUB_ATTESTATION_RECORDED_PENDING_RATIFICATION`.

A governança aprovada em `rfc/RFC-0099-architecture-governance.md` requer ownership, Cross Review, compatibilidade e decisões rastreáveis. A documentação referente à RFC-0020 exige manifestações de Architecture Review, Platform Owner e Security Owner. Em desenvolvimento individual, a autoria, a implementação e a decisão podem estar concentradas; isso cria risco de autovalidação e não equivale a revisão independente.

**Problema a resolver:** tornar a rotina documental viável para um mantenedor único, preservando segregação por risco e sem apresentar análise automatizada como parecer humano.

## 2. Objetivos e não objetivos

**Objetivos:** rastrear autoria e decisões; classificar risco; produzir evidências reproduzíveis; identificar conflitos; permitir revisão externa focalizada; estabelecer gatilhos de parada e escalonamento; facilitar auditoria posterior.

**Não objetivos:** nomear ou ratificar automaticamente pessoas; alterar RFC-0099 ou RFC-0020; dispensar Cross Review atualmente obrigatório; transformar CI, agentes de IA ou autoavaliação em sign-off independente; liberar OS-DATA-0001, banco de dados, migrations ou deploy.

## 3. Modelo proposto de responsabilidade

| Papel ou função | Arranjo proposto | Limitação |
| --- | --- | --- |
| Responsável e desenvolvedor | Uma mesma pessoa pode elaborar especificação, código, testes e decisões operacionais, com evidência e conflito declarados. | A autoavaliação é identificada como tal; não recebe selo de independência. |
| Architecture Owner | Designação somente após conclusão da ratificação atualmente pendente. | Aprovação final não substitui Cross Review. |
| Analista assistido por IA | Pode produzir matriz de riscos, comparar RFCs, redigir perguntas, sugerir testes. | Nunca assina parecer humano; evidência deve ser conferível. |
| Revisor independente | Pessoa devidamente designada para os temas que a governança vigente exige ou os gatilhos de risco recomendam. | Decisão assinada, datada, vinculada a documento/commit e conflito declarado. |

Não há nomeação implícita de Platform Owner, Security Owner ou Operations Owner. A acumulação de papéis só poderá ser aceita mediante decisão expressa e compatível com a governança aplicável.

## 4. Classificação de mudanças e controles candidatos

As categorias abaixo são **proposta**, não nova regra efetiva:

| Classe | Exemplos | Evidências candidatas | Limite de decisão |
| --- | --- | --- | --- |
| G0 — editorial | Grafia, link e redação sem alteração semântica | Diff, checagem de referências, trilha Git | Aprovação editorial pelo mantenedor, desde que não altere contratos/decisões vigentes |
| G1 — interna, não estrutural | Refatoração sem alteração de contrato, testes internos | Issue/task, diff, typecheck/lint/test/build, testes de regressão | Autoavaliação explicitada; escalar quando houver dúvidas sobre fronteiras |
| G2 — arquitetura/contratos | Novas interfaces públicas, lifecycle, tenancy, persistência, plugins, breaking changes | RFC/ADR conforme RFC-0099, matriz de compatibilidade, Cross Review, parecer rastreável | **Requer o processo normativo vigente**, não uma autoaprovação |
| G3 — risco elevado | Segurança, dados pessoais, isolamento multi-tenant, migrations destrutivas, produção, credenciais | Threat model, testes negativos, rollback/restore, auditoria, pareceres exigidos | **Bloqueado** sem todos os gates formais e autorizações específicas aplicáveis |

Uma mudança que se enquadre em mais de uma classe recebe a classe de maior risco. A classificação deve justificar por que impactos em segurança, compatibilidade e operação foram incluídos ou descartados.

## 5. Workflow candidato para uma tarefa

1. **Registrar** task/issue com objetivo, escopo, não objetivos, arquivos/subsistemas afetados e vínculo a RFC/ADR.
2. **Classificar** G0–G3; registrar classificação e possível conflito de funções.
3. **Preparar** branch e PR contendo o diff e uma lista explícita de contratos/tenants/consumidores impactados.
4. **Verificar** lint, tipos, testes, build, auditorias pertinentes e evidência reproduzível. Falhas ou testes não executados permanecem visíveis.
5. **Revisar** cada risco e checklist; distinguir `SELF_REVIEW`, `AI_ASSISTED_ANALYSIS`, `INDEPENDENT_REVIEW` e `NOT_REVIEWED`.
6. **Decidir** com autor, data, referência, condições, conflitos e indicação `ACCEPT`, `ACCEPT_WITH_CONDITIONS` ou `REQUEST_CHANGES` **somente por autoridade habilitada**.
7. **Integrar** apenas com autorização expressa e checks aplicáveis; publicação/deploy e migração exigem autorizações próprias.
8. **Auditar** depois da integração: registrar SHA, resultado de CI, evidências de produção quando autorizadas, pendências e possibilidade de rollback.

Este fluxo não modifica as regras já aprovadas: durante a fase de proposta, continuam prevalecendo RFC-0099 e os gates existentes.

## 6. Registro mínimo de auditoria por PR

| Campo | Registro exigido na proposta |
| --- | --- |
| Task / PR / commit | Identificadores e links permanentes |
| Autor e decisão | Nome, conta, papel, data, base de autoridade |
| Escopo e classe de risco | G0–G3, justificativa e subsistemas afetados |
| Contratos e documentos afetados | RFCs, ADRs, interfaces e versões |
| Revisores e tipo de revisão | Identidade, mandato, `SELF_REVIEW` ou `INDEPENDENT_REVIEW`; agentes IA separados |
| Evidência técnica | Comandos/checks/CI, testes negativos, resultados, falhas e exceções |
| Segurança e tenancy | Ameaças, isolamento, privilégios, dados e tratamentos |
| Conflitos e condições | Acumulação de função, impedimentos, riscos residuais e aceite competente |
| Decisão / autorização | Resultado, referência verificável, decisão de merge e, separadamente, deploy |
| Reversibilidade | Plano de rollback/restore e responsáveis quando relevante |

A ausência de um campo não pode ser substituída por `PASS` presumido. Evidência insuficiente gera `PENDING` ou `BLOCKED`.

## 7. Controles de segregação e escalonamento

- **Conflito explícito:** quando autor e avaliador forem a mesma pessoa, registrar `SELF_REVIEW` e não `INDEPENDENT_REVIEW`.
- **Revisão independente:** solicitar quando exigida por RFC vigente; também recomendada para riscos G2/G3, mesmo que uma futura política venha a admitir alguma sobreposição de papéis.
- **IA como apoio:** relatórios de IA são rascunhos verificáveis, nunca decisões de uma pessoa inexistente.
- **Parada obrigatória:** contrato público novo ou alterado sem RFC; risco de vazamento entre tenants; ameaça sem mitigação; migração irreversível sem plano; teste essencial falhando; credenciais expostas; autoridade de aprovação não demonstrada.
- **Exceção:** não há exceção implícita. Qualquer mudança nas obrigações da RFC-0099 deve ser proposta e aprovada por processo normativo aplicável antes de ser usada.
- **Mudança urgente:** incidente pode ter contenção operacional sob autoridade existente; isso não valida mudança arquitetural permanente sem revisão retrospectiva e processo adequado.

## 8. Questões abertas que requerem decisão humana

1. Quem possui competência verificável para ratificar a designação de Architecture Owner? O registro presente ainda requer corroboração; a autoria no GitHub não resolve independência por si só.
2. Quem pode assumir Architecture Review, Platform Owner e Security Owner, e quais acumulações são admissíveis sem inviabilizar os pareceres?
3. Deve o projeto prever revisores externos sob demanda para RFCs e riscos G2/G3? Como identificar identidade, experiência e conflitos?
4. Que partes desta proposta exigem uma RFC nova versus um guia operacional compatível com RFC-0099?
5. Qual é o processo legítimo para discutir uma alteração da própria governança sem circularidade de autoaprovação?

**Não preencher respostas por inferência.** A proposta precisa de uma análise de compatibilidade com RFC-0099 e de decisão de governança separada antes de adquirir efeito normativo.

## 9. Compatibilidade, dependências e riscos

- **RFC-0099:** nenhuma emenda feita. A exigência de Cross Review e o lifecycle continuam inalterados.
- **RFC-0020:** permanece `Draft`; os pareceres Architecture Review / Platform Owner / Security Owner seguem `PENDING`.
- **ADR-0006/0007:** continuam `Draft`, sem autorização de implementação.
- **OS-DATA-0001:** `BLOCKED`; RLS E2E antes de dados multi-tenant reais em produção, ou alternativa autorizada por RFC aprovada.
- **Contratos públicos:** nenhum modificado.
- **Riscos desta proposta:** burocracia excessiva para tarefas G0/G1; falso conforto de checks automatizados; circularidade na aprovação da governança; conflitos de papéis; confusão entre merge documental e aprovação. Mitigações: classificação proporcional, logs explícitos, revisão externa quando exigida e ausência de transição automática de status.

## 10. Próximas etapas — ainda não autorizadas

1. Revisar esta proposta em PR Draft como **documento de discussão**.
2. Obter manifestação do responsável sobre o modelo de classificação e revisão externa; não interpretar o merge documental como aprovação normativa.
3. Se for alterar o regime aprovado, propor **RFC de governança separada** com número verificado e Cross Review próprio; não selecionar número arbitrário.
4. Após eventual aprovação formal, atualizar os templates e critérios operacionais por PRs distintos, mantendo rastreabilidade.
5. Tratar as revisões da RFC-0020 em seu fluxo específico, sem preenchê-las retroativamente.

**Resultado desta entrega:** somente uma proposta para análise. Sem RFC/ADR aprovada, sem alteração de status, sem implementação, sem migrations, sem deploy.

## Referências do repositório

- `rfc/RFC-0099-architecture-governance.md`
- `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md`
- `docs/governance/OS-PHASE-02-RATIFICATION-REVIEW-ROUTING.md`
- `docs/governance/OS-PHASE-02-REVIEW-SIGNOFF.md`
- PR #14: `docs/governance/OS-PHASE-02-RFC-0020-REVIEW-PACKAGE.md` (ainda em Draft; não constitui fonte normativa)
- `docs/plans/OS-DATA-0001-EXECUTION-GATE.md`
