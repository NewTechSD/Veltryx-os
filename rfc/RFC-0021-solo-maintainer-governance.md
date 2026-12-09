# RFC-0021: Governança Auditável para Mantenedor Único

Status: Draft  
Version: 0.4  
Type: RFC de governança — proposta, sem efeito normativo  
Owner: Architecture Team (titularidade individual sujeita à confirmação de governança)  
Reviewers: Architecture Review — PENDING; demais owners afetados — PENDING  
Created: 2026-12-09  
Last Updated: 2026-12-09  
Depends On: RFC-0001, RFC-0099  
Related To: RFC-0015, RFC-0019, RFC-0020, ADR-0006, ADR-0007, OS-PHASE-02  
Supersedes: None

> **Limite expresso:** esta RFC em `Draft` não cria exceções, não ratifica cargos, não aprova revisões por conta própria, não permite implementação de RFC-0020 e não modifica a RFC-0099 aprovada. Até aprovação válida, RFC-0099 e os gates existentes prevalecem.

## Índice

1. Visão geral
2. Problema e contexto
3. Objetivos
4. Não objetivos
5. Princípios e compatibilidade
6. Papéis, identidade e conflitos
7. Classes de risco e regras de escalonamento
8. Lifecycle proposto de mudança
9. Evidência e trilha de auditoria
10. Revisão de arquitetura, segurança e operações
11. Contenção e incidentes
12. Adoção e transição
13. Alternativas e trade-offs
14. Critérios para eventual aprovação
15. Riscos e questões pendentes
16. Glossário e referências
17. Ajustes pós-parecer consultivo
18. Decisões propostas

## 1. Visão geral

Esta proposta estuda como conduzir desenvolvimento e manutenção de um sistema criado por um único responsável, garantindo evidências verificáveis e controles proporcionais ao risco. O Veltryx OS é desenvolvido individualmente segundo declaração do responsável pelo projeto. A autodesignação como Architecture Owner foi registrada em `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md`, mas ainda consta `GITHUB_ATTESTATION_RECORDED_PENDING_RATIFICATION`.

A RFC-0099 permanece a norma principal de arquitetura. A presente RFC propõe mecanismos operacionais e **não** presume poderes para substituir as exigências de revisão ou validar a si mesma.

## 2. Problema e contexto

Em projetos individuais, autor, implementador, mantenedor e proponente de decisões podem coincidir. Isso dificulta segregação de funções, revisão independente, detecção de erros e aprovação de mudanças sensíveis. Ao mesmo tempo, exigir o mesmo ritual burocrático para correção tipográfica e alteração de isolamento de tenant gera custo desproporcional.

O objetivo é formalizar a distinção entre:

- **trabalho realizado:** código, testes, documentação e evidências;
- **análise assistida:** checklists, IA e resultados automatizados;
- **autoavaliação:** parecer do próprio autor com conflito declarado;
- **revisão independente:** avaliação por pessoa habilitada e distinta quando exigida;
- **decisão normativa:** ato explícito da autoridade competente, sob RFC-0099.

### Fluxo de decisão proposto

```text
Task/Issue -> Classificar risco -> Branch/PR -> Evidências/CI
                   |                                  |
                   v                                  v
            G0/G1 interno?                    Revisão declarada
                   |                          SELF / EXTERNAL
                   |                                  |
                   +--------------+-------------------+
                                  v
                     Regras vigentes satisfeitas?
                            /              \
                           não             sim
                           |                |
                         BLOCKED      Decisão rastreada
                                            |
                                     Merge autorizado?
                                            |
                                Deploy/migration: gate próprio
```

Nenhuma etapa desse fluxo transforma um check automatizado em parecer humano.

## 3. Objetivos

1. Registrar autoria, escopo, versões, riscos, decisões e evidências verificáveis.
2. Dimensionar controles ao risco sem afrouxar regras normativas vigentes.
3. Tornar explícitos os conflitos de função e a ausência de independência.
4. Manter bloqueios técnicos e de produção até condições formalmente satisfeitas.
5. Permitir integração futura de revisores externos pontuais quando necessários.
6. Garantir rastreabilidade para auditoria posterior, inclusive em decisões individuais.

## 4. Não objetivos

- Alterar o status ou o contrato da RFC-0099, RFC-0020 ou de qualquer ADR.
- Nomear ou ratificar Architecture Owner, Platform Owner, Security Owner ou revisores.
- Aprovar `OS-DATA-0001`, PostgreSQL, Prisma ou migrações.
- Fazer CI, IA ou autoavaliação valerem como parecer independente.
- Autorizar o mantenedor a dispensar Cross Review existente sem alteração normativa aprovada.
- Criar mecanismo de publicação automática ou de alterações em produção.
- Introduzir novas interfaces de Kernel, Runtime, Contracts, Builder, Modules ou Plugins.

## 5. Princípios e compatibilidade

A RFC-0099 §§2, 4, 6, 10–12, 16 define Architecture/RFC First, lifecycle, ownership, Cross Review e auditoria. Estas obrigações **continuam vigentes durante o Draft** da RFC-0021. O modelo proposto deve operar como especificação subordinada caso seja aprovado.

### Compatibilidade preliminar

| Norma | Proposta | Conclusão de preparação |
| --- | --- | --- |
| RFC-0099 §§2 e 6 | Mudança estrutural continua exigindo RFC | Compatível em intenção; aprovação formal pendente |
| RFC-0099 §4 | Draft não libera implementação; Review não libera produção | Mantido |
| RFC-0099 §10 | Papéis e competências devem ser identificados | Não resolvido; nenhum titular adicional presumido |
| RFC-0099 §§11–12 | Critérios e Cross Review obrigatórios | Preservados; nenhum substituto foi aprovado |
| RFC-0099 §16 | Auditoria deve identificar autor, decisões e impactos | Proposta detalha meios de registro |
| RFC-0019/RFC-0020 | Segurança, tenancy e persistência seguem gates próprios | Sem alteração |

Esta tabela é análise da proposta, não um parecer assinável de Cross Review.

### Delimitação normativa proposta — decisão P1

**Proposta preferencial para discussão:** a RFC-0021 seria **aditiva e subordinada** à RFC-0099, regulamentando classificação de risco, documentação, transparência de autoverificação e evidências de auditoria. Não propõe eliminar Cross Review, redistribuir mandatos ou converter autoavaliação em avaliação independente.

- **Poderia ser detalhado nesta RFC:** critérios de classificação G0–G3, campos mínimos de PR, evidências técnicas e regras de escalonamento que **não** afrouxem a RFC-0099.
- **Exigiria alteração normativa separada e expressa:** dispensar ou substituir review requerido; mudar autoridade de aprovação; autorizar um autor a contar seu próprio parecer como independente; relaxar requisitos de tenancy, segurança, produção ou gates de OS-DATA-0001.
- **Regra de precedência:** em conflito, RFC-0099 e registros normativos em vigor prevalecem; RFC-0021 não é exceção nem mecanismo de ratificação.
- **Impacto em contratos públicos:** nenhum contrato de software é alterado. Efeitos futuros sobre papéis e aprovação exigirão análise normativa e Cross Review.
- **Decisão P1:** escolher formalmente entre adoção aditiva subordinada (recomendada na elaboração) ou intenção de emenda normativa; **PENDING**.

Este esclarecimento não resolve a competência ou independência de revisores.

## 6. Papéis, identidade e conflitos

| Função | Atividade admissível na proposta | Restrição |
| --- | --- | --- |
| Responsável do projeto | Priorizar, especificar, desenvolver, apresentar evidências | Sua própria revisão deve ser identificada como `SELF_REVIEW` |
| Architecture Owner | Manter coerência e decidir no âmbito da autoridade confirmada | Nomeação pendente de ratificação; não substitui pareceres exigidos |
| RFC Owner | Redigir RFC, responder objeções e documentar mudanças | Autoria não substitui Cross Review |
| Reviewer habilitado | Confirmar escopo, riscos e compatibilidade | Identidade, competência, decisão e eventual conflito devem constar no registro |
| Operador | Executar ações explicitamente autorizadas em ambiente definido | Merge, migration e deploy são autorizações diferentes |
| IA/automação | Ajudar a analisar riscos, sugerir testes, comparar documentos | Não é pessoa, owner ou aprovador; nunca assina parecer |

Acumulação de papéis deve ser declarada. Quando a mesma pessoa for autora e revisora, a conclusão é `SELF_REVIEW`, não `INDEPENDENT_REVIEW`. Uma eventual alteração de quem pode revisar exigirá decisão de governança própria e não pode ser validada pela regra que ainda está em discussão.

## 7. Classes de risco e regras de escalonamento

**Proposta de classificação operacional, sem força normativa presente:**

| Classe | Exemplos | Evidência mínima candidata | Condição de decisão |
| --- | --- | --- | --- |
| G0 — Editorial | Links, ortografia, comentários sem efeito semântico | Diff, referência, CI quando aplicável | Sem alterar contrato, status ou regra vigente |
| G1 — Interna | Refatoração local sem alterar API pública, tenancy ou segurança | Issue, diff, testes e CI, revisão autoidentificada | Escalar se houver dúvida ou efeito transversal |
| G2 — Estrutural | Lifecycle, contrato, módulos, plugins, persistência, breaking change | RFC/ADR, matriz de compatibilidade, Cross Review e pareceres | Aplicar integralmente RFC-0099 |
| G3 — Crítica | Segurança, dados pessoais, isolamento de tenant, credenciais, migrations, produção | Modelo de ameaças, testes negativos, rollback e autorização de ambiente | Bloqueio até gates e revisões requeridos |

**Regra de precedência:** quando uma mudança se enquadrar em várias classes, usar a mais alta. Não dividir um conjunto de mudanças para reduzir artificialmente a classe. Qualquer item sujeito a RFC/ADR conforme RFC-0099 permanece sujeito à RFC/ADR, independentemente da classe.

## 8. Lifecycle proposto de mudança

1. **Abrir task:** objetivo, não objetivos, impacto, risco, responsáveis e documentos relacionados.
2. **Classificar:** justificar G0–G3, impacto em contratos, segurança, tenancy e produção.
3. **Planejar:** testes, reversibilidade, critérios de aceitação, evidências esperadas.
4. **Implementar somente quando permitido:** criar branch, PR e mudanças restritas ao escopo aprovado; em RFC/ADR Draft não se presume autorização de implementação.
5. **Coletar evidências:** typecheck, lint, testes, build, auditoria de dependências e verificações específicas.
6. **Revisar:** identificar `SELF_REVIEW`, `AI_ASSISTED_ANALYSIS`, `INDEPENDENT_REVIEW` ou `NOT_REVIEWED`; registrar autor, resultado, conflitos e evidência.
7. **Decidir:** somente autoridade habilitada e com gates satisfeitos pode registrar `ACCEPT`, `ACCEPT_WITH_CONDITIONS` ou `REQUEST_CHANGES`.
8. **Integrar:** merge somente após autorização explícita e aprovação aplicável; deploy e migrations requerem autorização distinta.
9. **Auditar:** SHA, CI, alterações, evidências, pendências, incidentes e possíveis reversões.

### Condições de parada

- Qualquer decisão estrutural sem RFC aplicável.
- Ausência de reviewer ou autoridade exigida.
- Falha em teste essencial ou insegurança de tenant.
- Secret vazado, migração irreversível sem rollback/restore comprovado ou alteração de contrato não revisada.
- Tentativa de transformar análise automatizada em autorização humana.
- Incompatibilidade com um gate já vigente.

## 9. Evidência e trilha de auditoria

Todo PR sujeito ao processo, se adotado formalmente, deverá identificar:

| Campo | Evidência esperada |
| --- | --- |
| Identidade e função | Autor, owner, revisor, account/mandato e conflito |
| Alteração e vínculo | Issue, branch, base/head SHA, diff, RFC/ADR/contratos |
| Risco e alcance | G0–G3 com justificativa, dados, tenants e consumidores afetados |
| Testes | Comandos, ambiente, CI, resultado, falhas, testes não executados |
| Segurança | Ameaças, mitigação, acesso cross-tenant, segredos e privilégios |
| Revisão | Escopo, pessoa responsável, conflitos e tipo de review |
| Decisão | Resultado explícito, condições, data e link rastreável |
| Operação | Ambiente, reversibilidade, backup, rollback, migrations e deploy |
| Pendências | `PENDING`, `BLOCKED`, responsável e critério de desbloqueio |

Não registrar `PASS` para requisitos não verificados. Evidências geradas por IA são marcadas `AI_ASSISTED_ANALYSIS`. O relatório de CI não possui competência para ratificar papéis.

## 10. Revisão de arquitetura, segurança e operações

Para G2 e G3, aplicar integralmente a RFC-0099 e os registros específicos do subsistema. Para RFC-0020, permanecem obrigatórios os encaminhamentos a Architecture Review, Platform Owner e Security Owner documentados em `docs/governance/OS-PHASE-02-REVIEW-SIGNOFF.md`.

### Proposta para projeto individual

- **Opção A:** obter pessoas habilitadas para revisões independentes, sob demanda.
- **Opção B:** estudar mecanismo alternativo específico, com garantias equivalentes, **somente mediante RFC de governança aprovada pelo processo vigente**. Não há transição automática ou dispensa retroativa.
- Documentar custos, evidências, conflitos e limites de cada opção antes da decisão.
- Se nenhum caminho legítimo puder atender ao requisito, registrar `BLOCKED` e não avançar a decisão.

## 11. Contenção e incidentes

Ações emergenciais limitadas à contenção sob autorização operacional já existente podem ser registradas e auditadas. A urgência não cria competência para aprovar nova arquitetura ou migrar dados sem gates. Correções permanentes devem passar pelo processo normativo posterior.

## 12. Adoção e transição

Enquanto `RFC-0021` estiver `Draft` ou `Review`, seu conteúdo é apenas proposta.

### Plano piloto proposto — parâmetros ainda pendentes

Adoção será prospectiva, não retroativa, e nenhuma regra será aplicada antes de aprovação. O ato competente deverá preencher:

| Parâmetro | Critério proposto | Estado |
| --- | --- | --- |
| Início e data de vigência | Decisão explícita e referência no repositório | **PENDING** |
| Período piloto | Duração, quantidade mínima de PRs e condições de encerramento | **PENDING** |
| Responsável pela amostragem | Pessoa com papel verificado para auditar registros e classificação | **PENDING** |
| Métrica de qualidade | PRs com evidência completa, falhas, reclassificações e tempo de review | **PENDING** |
| Reavaliação | Data, relatório, correções e critério de continuidade | **PENDING** |
| Reversão | Suspensão do novo fluxo com retorno à RFC-0099 e preservação do histórico | **PENDING** |

Estes parâmetros são proposta, não decisões já tomadas.

Caso venha a ser `Approved` por processo legitimamente verificado:

1. Publicar decisão e sua compatibilidade com RFC-0099, incluindo interpretação dos papéis e o escopo das regras.
2. Estabelecer versão e data de vigência **prospectiva**, sem retroagir às pendências de RFC-0020.
3. Implantar checklists/templates mediante PRs separados e revisão de suas permissões.
4. Revisar após período piloto definido na decisão, registrar falhas e ajustar mediante RFC/ADR conforme efeito.
5. Preservar registros históricos, inclusive evidências e decisões sob regras anteriores.

**Sem a decisão normativa:** nenhuma etapa de adoção é considerada autorizada.

## 13. Alternativas e trade-offs

| Alternativa | Benefícios | Riscos/limites |
| --- | --- | --- |
| A — Manter processo vigente e contratar revisões pontuais | Independência mais clara, sem mudar RFC-0099 | Custo e disponibilidade de especialistas |
| B — Adotar apenas templates/checklists subordinados | Baixo custo operacional, melhor rastreabilidade | Não resolve ausência de sign-offs exigidos |
| C — Alterar governança para auto-revisão por exceção | Potencial rapidez | Alto risco de circularidade, conflito e rebaixamento de controles; exige aprovação prévia válida |
| D — Bloquear mudanças de alto risco até revisão adequada | Preserva segurança e integridade normativa | Atrasa roadmap |

**Inclinação da proposta:** combinar B para organização com A ou D nos casos G2/G3, até decisão normativa legítima. Isso não é aprovação da alternativa.

## 14. Critérios para eventual aprovação

### Gate de competência e prevenção da circularidade — P0

Esta sequência exige comprovação **pela governança vigente**, não é um caminho automático criado pela RFC-0021:

1. **Corroborar a autoridade de nomeação:** juntar evidência verificável de quem pode ratificar o Architecture Owner e concluir o registro próprio; manter `PENDING` quando ausente.
2. **Identificar reviewers:** registrar conta, mandato, qualificação, conflitos e competência para revisar a RFC-0021 sob a RFC-0099 vigente.
3. **Obter Cross Review humano:** avaliar impactos em RFC-0099, segurança, contratos, lifecycle e acúmulo de funções; colher pareceres datados e links.
4. **Resolver divergências:** sem legitimidade demonstrada para o processo, manter `BLOCKED_FOR_NORMATIVE_APPROVAL`; nunca inventar regra de autoaprovação.
5. **Deliberar separadamente:** só após evidências e decisão competente avaliar `Draft → Review → Approved`, com data de vigência prospectiva. Merge documental não efetiva isso.

**Todos os requisitos permanecem PENDING.** Nem esta redação nem análise por IA constitui sua comprovação.

A RFC-0021 somente poderá progredir em seu lifecycle mediante:

- [ ] Owner e autoridade de decisão verificados.
- [ ] Cross Review formal contra RFC-0099 e RFCs relacionadas, com evidências e parecer datado.
- [ ] Decisão explícita sobre conflitos de papéis e modelo de revisão independente.
- [ ] Identificação de impactos em contratos, segurança, tenancy, operações, observabilidade e compatibilidade.
- [ ] Resolução do problema de circularidade: nenhum processo novo pode aprovar a si mesmo.
- [ ] Plano de adoção prospectiva, rollback de processo e comunicação.
- [ ] Registro dos reviewers, suas identidades, decisões e links na trilha de auditoria.
- [ ] Aprovação final por autoridade competente após requisitos anteriores.
- [ ] Status e versão alterados apenas em mudança própria, autorizada.

Todos os itens permanecem **PENDING**. CI aprovado ou merge documental não marca nenhum deles.

## 15. Riscos e questões pendentes

**Riscos:** autovalidação, escopo mal classificado, fraqueza de segregação, excesso de burocracia, falsa segurança em CI/IA, decisões retroativas e aprovação da própria regra.

**Questões abertas:** qual é a autoridade verificável para ratificar o Architecture Owner; quais papéis podem acumular-se; como designar revisores independentes; como evitar aprovação circular da norma de governança; qual limiar exige parecer externo; qual será o custo operacional e período de revisão piloto.

**P0 não resolvidos:** ratificação/autoridade verificável, reviewers com mandatos e Cross Review humano, deliberação por autoridade competente. **P1 parcialmente tratado em proposta:** escopo aditivo recomendado e plano piloto parametrizado, mas decisões e valores ainda não adotados. Não apresentar como concluídos.

Sem respostas formalmente registradas, **a RFC permanece Draft**.

## 16. Glossário e referências

- **Mantenedor único:** pessoa que conduz o desenvolvimento sem equipe técnica permanente.
- **SELF_REVIEW:** apreciação por autor ou envolvido com potencial conflito; não independente.
- **INDEPENDENT_REVIEW:** parecer de pessoa habilitada, com independência avaliada e identidade registrada.
- **AI_ASSISTED_ANALYSIS:** material auxiliar produzido com IA; não decisão humana.
- **G0–G3:** classes propostas de triagem por risco; não alteram obrigações de RFC-0099.

Referências:

- `rfc/RFC-0099-architecture-governance.md`
- `docs/governance/OS-SOLO-MAINTAINER-GOVERNANCE-PROPOSAL.md` (PR #15, Draft)
- `docs/audits/OS-SOLO-MAINTAINER-GOVERNANCE-COMPATIBILITY.md` (PR #15, Draft)
- `docs/governance/OS-PHASE-02-RATIFICATION-REVIEW-ROUTING.md`
- `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md`
- `docs/governance/OS-PHASE-02-REVIEW-SIGNOFF.md`
- `docs/plans/OS-DATA-0001-EXECUTION-GATE.md`

## 17. Ajustes propostos após parecer técnico consultivo

**Origem:** [parecer técnico assistido no PR #16](https://github.com/NewTechSD/Veltryx-os/pull/16#issuecomment-7560372122). As recomendações F-01 a F-08 são contribuições de `AI_ASSISTED_ANALYSIS`, sem constituir sign-off humano. Os controles abaixo permanecem **propostos**, sem adoção normativa.

### 17.1 Criticidade versus operação (F-03)

O eixo G0–G3 mede **impacto e criticidade**, enquanto marcadores de execução indicam **autorização e evidência obrigatórias**. Um PR pode ter múltiplos marcadores, independente da classe de risco:

| Marcador proposto | Quando aplicar | Controle que não pode ser dispensado |
| --- | --- | --- |
| `REQUIRES_DEPLOY_AUTH` | Qualquer publicação ou atualização de ambiente | Autorização operacional expressa para o ambiente |
| `REQUIRES_MIGRATION_AUTH` | Evolução de esquema ou dados | Gate de migrations, reversibilidade, backup/restore quando pertinente |
| `REQUIRES_SECURITY_REVIEW` | Mudança de autenticação, permissões, segredos, dados pessoais ou escopo tenant | Avaliação de ameaças e reviews exigidos por normas vigentes |
| `REQUIRES_RFC_CROSS_REVIEW` | Mudança que exige RFC sob RFC-0099 | Cross Review e demais pareceres normativos |
| `REQUIRES_PRODUCTION_GATE` | Mudança que atinge ambiente de produção | Gate específico de produção, sem inferir autorização de merge |

**Precedência:** marcadores **adicionam** controles, jamais removem obrigação existente. Riscos reais de vazamento entre tenants, credenciais comprometidas ou migrations destrutivas continuam G3; uma mudança funcional G1 com deploy rotineiro continua sujeita à autorização de deploy. Os exemplos TC-12/18 devem ser lidos com esse princípio, sem reinterpretar retroativamente regras vigentes.

### 17.2 Exercícios reproduzíveis de governança (F-04)

Antes de eventual adoção, a pessoa responsável por conferir o piloto deverá executar e **registrar** uma simulação de classificação para TC-03, TC-05, TC-08, TC-10, TC-12, TC-17, GOV-N03, GOV-N04, GOV-N06 e GOV-N07, com:

1. contexto/condições iniciais e diff ou descrição sintética;
2. classe e marcadores de autorização esperados;
3. pessoa examinadora, data, SHA da versão dos casos e conflitos;
4. evidência produzida, decisão `PASS`, `FAIL` ou `BLOCKED` e motivo;
5. tratamento de divergências e reteste.

Não declarar esses casos executados por sua mera documentação. Os exercícios do processo não substituem testes reais de integração, segurança, RLS ou E2E.

### 17.3 Independência e conflitos de reviewer (F-05)

O registro de parecer deve identificar: identidade/conta; mandato e base documental; expertise no escopo; autoria/contribuições anteriores no assunto; vínculo econômico ou contratual com o responsável; interesse no resultado; parentesco ou relações relevantes quando voluntariamente declarados e pertinentes; versão/SHA efetivamente revisado; limitações; decisão e data. Dados pessoais sensíveis não devem ser exigidos ou publicados em issues públicas.

**Independência é avaliada, não presumida**: contratar alguém não torna automaticamente sua análise independente; vínculos não são proibição automática, mas exigem declaração e avaliação competente. Se o mandato formal ou a independência não puderem ser demonstrados, registrar `CONSULTATIVE_REVIEW` ou `PENDING`, não `INDEPENDENT_REVIEW`.

### 17.4 Piloto sugerido — sem aprovação (F-06)

Parâmetros **candidatos para decisão futura**, substituindo nenhum valor `PENDING` da seção 12:

| Parâmetro | Referência sugerida | Situação normativa |
| --- | --- | --- |
| Duração | 30 dias a partir de data de vigência aprovada | `PENDING` |
| Amostra | Pelo menos 10 PRs com casos de mais de uma classe, se houver alterações elegíveis | `PENDING` |
| Completude de decisões/conflitos | 100% dos PRs incluídos com campos obrigatórios identificados | `PENDING` |
| Violação de gate G2/G3 | Tolerância zero para integração ou execução sem gate aplicável | Gate vigente preservado |
| Auditoria | Avaliação final por pessoa designada, com parecer e plano de ação | `PENDING` |
| Resposta a falhas | Suspensão do piloto em falha grave; registro e correção de desvios documentais | `PENDING` |

Se o período não produzir amostra suficiente, não presumir aprovação; deliberar extensão ou encerramento. Os valores acima não entram em vigor sem ato competente.

### 17.5 Integridade, retenção e referência de evidências (F-07)

Propor links permanentes para commits, checks e decisões; preservar histórico de edições; corrigir parecer material por nova manifestação rastreável; **não publicar tokens, segredos, dados pessoais ou documentos societários sensíveis** em PRs/issues. Retenção, acesso a evidências privadas e descarte deverão seguir política aplicável definida antes de adoção; não presumir política inexistente.

### 17.6 Rastreabilidade do parecer (F-08) e condições não resolvidas (F-01/F-02)

O relatório de revisão preliminar corresponde à RFC v0.1 e é histórico. O relatório consolidado corresponde à v0.2; o [parecer consultivo no PR #16](https://github.com/NewTechSD/Veltryx-os/pull/16#issuecomment-7560372122) também analisou v0.2. **Esta versão v0.3 precisa de nova verificação de conteúdo e novo CI no seu SHA**, sem reaproveitar assinatura anterior.

A preferência por modelo aditivo subordinado à RFC-0099 **continua proposta, não decidida**. Ratificação do Architecture Owner, mandato de reviewers, conflitos, Cross Review humano e decisão de autoridade competente permanecem `PENDING` e bloqueiam aprovação normativa.

### 17.7 Manifestação do responsável — espaço reservado, sem assinatura

A manifestação de apoio e encaminhamento da proposta foi publicada como [comentário no PR #16](https://github.com/NewTechSD/Veltryx-os/pull/16#issuecomment-7560444065), em **2026-12-09 às 17:46:01 UTC**, pela conta GitHub `NewTechSD`. O texto identifica o signatário como **Breno Henrique da Silva Santos** e afirma sua capacidade de responsável e desenvolvedor do projeto. É uma **atestação em primeira pessoa** vinculada ao comentário e à conta, não verificação independente da identidade natural ou do mandato.

- Manifestação do responsável: `GITHUB_DECLARATION_RECORDED`.
- Versão mencionada na declaração: **RFC-0021 v0.3**, ainda `Draft`.
- Alcance: concordância com encaminhamento documental, reconhecimento da RFC-0099 vigente e autorização para prosseguir com coleta de evidências.
- Referência: [comentário de declaração no PR #16](https://github.com/NewTechSD/Veltryx-os/pull/16#issuecomment-7560444065).
- Verificação independente de identidade/autoridade e ratificação do Architecture Owner: `PENDING` (issue #17).
- Revisores habilitados, conflitos e Cross Review humano: `PENDING` (issue #18).
- Aprovação e efeito normativo desta RFC: `NOT_APPROVED`.

**Sem extensão implícita:** a manifestação exclui expressamente aprovação normativa da RFC, implementação, migrations e deploy. Também não autoriza merge. O comentário não equivale a parecer independente, não resolve conflitos entre papéis e não altera o lifecycle `Draft`.

## 18. Decisões propostas

1. Instituir classificação de riscos apenas como triagem, sem substituir obrigações normativas.
2. Distinguir explicitamente evidência, autoavaliação, análise assistida e revisão independente.
3. Manter gates de segurança e produção fora do fluxo de merge documental.
4. Exigir processo próprio, competente e auditável antes de qualquer adaptação normativa.
5. Não alterar nem desbloquear RFC-0020, ADR-0006/0007 ou OS-DATA-0001 por consequência desta RFC.

**Nenhuma decisão acima está aprovada enquanto RFC-0021 não concluir o lifecycle da RFC-0099.**

## 19. Decisao do proprietario e vinculo com a emenda RFC-0099 v1.1

Em **2026-12-09**, o responsavel pelo Veltryx OS decidiu expressamente adotar **governanca de mantenedor unico**, com autoridade final humana do proprietario e ChatGPT/Codex como apoio tecnico. Foi informado o uso interno para seus negocios e a ausencia de uma equipe adicional de arquitetura. A decisao esta transcrita em `docs/governance/OS-GOV-OWNER-001-OWNER-DECISION.md`. **Evidencia:** declaracao do usuario na conversa, sem atribuicao de parecer a terceiro.

Essa manifestacao **supera a premissa de processo com multiplos times** e aprova o encaminhamento de uma **emenda expressa** da RFC-0099 v1.1. Como as secoes anteriores desta RFC-0021 v0.3 pressupunham a obrigacao de segundo revisor humano da RFC-0099 v1.0, a solucao escolhida foi **alterar a RFC-0099 explicitamente** (em vez de fingir que esta RFC subordinada poderia dispensar a regra vigente). A emenda e a transcricao estao no mesmo PR #16.

### 19.1 Deliberacao e conflito documentado

- `OWNER_BUSINESS_AND_GOVERNANCE_DIRECTION`: **APPROVED BY OWNER STATEMENT**.
- `SECOND_INDEPENDENT_REVIEWER_DEFAULT`: **REMOVED ONLY PROSPECTIVELY WHEN RFC-0099 v1.1 IS MERGED INTO MAIN**.
- `ARCHITECTURE_CROSS_REVIEW`: permanece obrigatorio como **verificacao tecnica documentada** pelo proprietario assistido por IA, explicitamente **nao independente**.
- `OWNER_SELF_APPROVAL_CONFLICT`: **DECLARED/ACCEPTED BY OWNER**; risco compensado com testes, evidencias, rastreabilidade e gates por classe.
- `RFC_0021_STATUS`: **Draft**, ainda nao e fonte normativa principal; regras aplicaveis apos adocao constam da RFC-0099 v1.1.
- `RFC_0099_v1_1_EFFECTIVENESS`: **PENDING_MAIN_MERGE**; ate entao prevalece v1.0 da main.
- `MERGE_MIGRATION_DEPLOY_AUTHORIZATION`: **SEPARATE; NOT_GRANTED BY THIS DECISION**.

### 19.2 Precedencia e trabalho futuro

**Depois da emenda vigorar**, as propostas G0–G3 desta RFC-0021 podem ser aprovadas como procedimento auxiliar ou arquivadas como historico; nao criam segundo gate de reviewer externo que contradiga a escolha do proprietario. Antes da vigencia, as secoes anteriores desta RFC continuam **propostas** sem poderes para modificar a RFC-0099 v1.0.

A decisao de governanca **nao ratifica retroativamente** RFC-0020, ADR-0006/0007, OS-DATA-0001 ou RFC-0022/FIN-002B; requer deliberacao separada do proprietario sobre cada objeto, versao e risco.

**Resultado:** `OWNER_DECISION_RECORDED; RFC_0021_DRAFT; RFC_0099_AMENDMENT_AWAITING_MERGE`.
