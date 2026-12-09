# OS-GOV-OWNER-001 — Cross Review técnico assistido: emenda RFC-0099 v1.1

**Data:** 2026-12-09  
**Tipo:** `AI_ASSISTED_TECHNICAL_CROSS_REVIEW` — avaliação por ChatGPT, **não** revisor humano independente nem aprovação do texto final pelo proprietário.  
**Objeto:** `RFC-0099 v1.1` em proposta no PR #16, alinhamento com `RFC-0021 v0.4 (Draft)`, `AGENTS.md` e registro `OS-GOV-OWNER-001-OWNER-DECISION.md`.  
**Decisão humana de origem:** “SIM APROVO” do proprietário para um modelo de mantenedor único; esta declaração não é autorização implícita de merge, migrations ou deploy.

## 1. Mudança e incompatibilidade assumida

A emenda cria uma **exceção normativa expressa** à exigência de segundo revisor humano independente e à ideia de funções necessariamente ocupadas por equipes. Isso é uma mudança **material de governança**, não uma clarificação editorial da RFC-0099 v1.0.

O mecanismo proposto preserva a tarefa chamada `Cross Review` como checagem **técnica documentada** de RFCs, ADRs, contratos, riscos, breaking changes e dependências, mas admite revisão pelo proprietário com assistência de IA, identificada como `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE`. O revisor humano externo torna-se opcional salvo obrigações externas.

**Risco central:** a ausência de segundo parecer humano reduz a independência e pode aumentar erro não detectado. A aceitação desse risco pelo proprietário está declarada, não verificada por instituição externa.

## 2. Compatibilidade por dimensão

| Dimensão | Parecer assistido | Impacto / condição |
| --- | --- | --- |
| RFC-0099 §§4/6 | Mudança estrutural explicita | §0 define precedência, eficácia prospectiva e decisão individual. |
| RFC-0099 §§10/11/12 | Substituição intencional da independência | Responsável humano final + Cross Review técnico rastreável. Não simular segundo humano. |
| RFC-0099 §§16/20 | Compatibilização de auditoria/checklist | Tipo de review e conflito devem ser registrados. |
| RFC-0021 (Draft) | Compatível como proposta auxiliar, não como fonte normativa | §19 distingue decisão do proprietário e eficácia apenas por emenda RFC-0099 na main. |
| AGENTS.md | Alinhado prospectivamente | Instruções explícitas para agentes com ativação condicionada ao merge da emenda. |
| RFC-0002/0007 (Frozen), Contracts, Kernel | Nenhuma alteração de interface de software | Emenda documental não substitui revisão de mudanças futuras em contratos. |
| RFC-0011/0015/0019 | Gates de identidade, persistência e auth continuam | `tenantId` não é isolamento, nenhum dado real liberado. |
| RFC-0020 / ADR-0006/0007 / OS-DATA-0001 | Não altera status dos bloqueios | Decisões individuais futuras e segurança obrigatória. |
| RFC-0022 / IMP-FIN-002B (Draft) | Não aprova retroativamente | Proprietário deve decidir explicitamente sobre documentos e implementação sob governança vigente. |

## 3. Testes e verificações requeridos

- [x] Documentada a contradição com a regra antiga, sem afirmar que RFC-0021 Draft tem poder de revogar RFC-0099.
- [x] Registrar autorização humana de **direção de governança** por proprietário e limites da transcrição de IA.
- [x] Manter diferenças entre projeto/escopo, implementação, merge e produção.
- [x] Identificar conflito do proprietário sendo autor/revisor/decisor; nenhuma assinatura independente fictícia.
- [x] Manter riscos G2/G3, testes negativos, transações, segurança e limites legais/contratuais/regulatórios.
- [x] Definir eficácia futura **por merge na main** e não retroatividade.
- [ ] GitHub CI do HEAD final da emenda confirmado após publicação.
- [ ] Decisão de **merge em main** expressa e vinculada ao PR #16.
- [ ] Verificação pós-merge da norma em vigor e das instruções dos agentes.
- [ ] Revisões/decisões materiais de RFC-0022, FIN-002B e outros projetos conforme nova regra.

**Não foram executados testes locais por esta análise**; documentação em GitHub não comprova teste, build, segurança E2E ou auditoria humana externa. CI deve ser verificado separadamente.

## 4. Observações de risco

1. **Governança autodefinida:** o proprietário tem controle sobre o projeto e decide simplificá-lo; isso assume autovalidação. Registrar explicitamente, não mascarar com suposto sign-off independente.
2. **Adoção ainda não efetiva:** PR #16 continua proposta até merge autorizado. Até a integração, o texto anterior da RFC-0099 publicado em `main` permanece vigente.
3. **Aprovação não retroativa:** PRs, RFCs e gates antigos não viram `Approved` sem novos atos identificados.
4. **Proteção de terceiros:** o software interno pode lidar com informação de clientes, sócios e empresas; direito de acesso e proteção de dados continuam independentes da autonomia do proprietário sobre a arquitetura.
5. **Operações perigosas:** pagamentos reais, banco, credenciais, migrations e produção exigem autorização explícita e evidências adicionais; nem CI verde nem aprovação arquitetural equivalem a deploy.

## 5. Parecer

**`RECOMMEND_OWNER_ADOPTION_WITH_DISCLOSED_RISKS`** — proposta coerente com o fato de o software ser desenvolvido por um mantenedor único e com o objetivo de eliminar funções e revisores fictícios. A emenda traz uma mudança de política **deliberada** e reconhece a redução de independência. Sujeita à conferência de CI e **à autorização de merge específica do proprietário**.

Este parecer é **assistido por IA** e não pode ser apresentado como `HUMAN_INDEPENDENT_CROSS_REVIEW`. O usuário já aprovou o modelo; a publicação/merge da norma é ato separado.
