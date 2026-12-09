# RFC-0021 — Casos de classificação G0–G3 e testes de governança

**Estado:** `PROPOSED_EXAMPLES — NOT APPROVED`  
**Data:** 2026-12-09  
**Base:** `rfc/RFC-0021-solo-maintainer-governance.md` v0.2 (`Draft`)  
**Norma prevalecente:** `rfc/RFC-0099-architecture-governance.md` (`Approved`)

> Este documento é um conjunto de casos **hipotéticos** de teste do processo proposto. Classificações e evidências são recomendações preliminares, não decisões humanas, permissões de merge ou exceções a requisitos normativos. A classificação jamais libera uma implementação bloqueada por RFC/ADR ou gate vigente.

## 1. Regra geral de aplicação

1. Descrever o **efeito real** da mudança, e não apenas o nome do arquivo ou a quantidade de linhas.
2. Verificar interfaces públicas, dependências, lifecycle, tenancy, segurança, dados pessoais, produção e migrações.
3. Classificar pela classe **mais alta aplicável**, inclusive quando um PR misturar alterações.
4. Diante de escopo incompleto, conflito não explicado ou evidência insuficiente, registrar `NEEDS_CLASSIFICATION_REVIEW` ou `BLOCKED`; não escolher G0/G1 por conveniência.
5. A classe G0/G1 não dispensa RFC/ADR se a RFC-0099 exigir uma decisão arquitetural.
6. Marcar a origem da análise: `SELF_REVIEW`, `AI_ASSISTED_ANALYSIS`, `INDEPENDENT_REVIEW` ou `NOT_REVIEWED`; não confundir evidência de CI com sign-off.

## 2. Casos positivos e limítrofes

| Caso | Mudança hipotética | Classe proposta | Por quê | Evidência e gate |
| --- | --- | --- | --- | --- |
| TC-01 | Corrigir erro ortográfico em uma página de documentação, sem alterar o sentido | G0 | Edição sem mudança semântica | Diff textual; verificar links e ausência de alterações normativas |
| TC-02 | Corrigir link quebrado em README para documento existente | G0 | Navegação documental apenas | Link de destino, diff; checar se a referência não altera política |
| TC-03 | Trocar `Draft` por `Approved` em cabeçalho de uma RFC | **G2** | Alteração normativa, mesmo sendo uma única palavra | Decisão competente, Cross Review e trilha de lifecycle; **bloquear se ausentes** |
| TC-04 | Refatorar função privada sem alterar contrato ou dados | G1 | Mudança interna isolada | Testes de regressão, typecheck, lint, diff e autoverificação identificada |
| TC-05 | Refatorar função privada que alimenta decisões de autorização | **G3** | O caminho de segurança prevalece sobre o caráter privado da função | Testes negativos de autorização e revisão de segurança exigida |
| TC-06 | Criar uma nova interface pública em `packages/contracts` | G2 | Modifica contrato público e possíveis consumidores | RFC aplicável, compatibilidade e Cross Review; não implementar sob RFC Draft |
| TC-07 | Mudar versão de metadados compartilhados entre Runtime e Builder | G2 | Pode alterar fronteira entre subsistemas e compatibilidade | Análise de consumidores, versionamento, migração, RFC |
| TC-08 | Mudar consulta em repositório que filtra `tenantId` | **G3** | Risco direto de acesso cross-tenant | Threat model, default deny, testes negativos; avaliação de RLS onde exigido |
| TC-09 | Alterar login ou verificação de permissões | **G3** | Impacta autenticação/autorização | Testes negativos, credenciais, ameaças e parecer requerido |
| TC-10 | Atualizar dependência de testes sem impacto no runtime | G1 **condicional** | Pode ser interno, mas precisa confirmar cadeia transitiva | Lockfile, auditoria, tests/build e análise do diff; escalar em caso de CVE crítico |
| TC-11 | Atualizar dependência com vulnerabilidade explorável em produção | **G3** | Impacto de segurança do componente em uso | Escopo real, vulnerabilidade, mitigação, testes e autorização adequada |
| TC-12 | Criar migration reversível para dado compartilhado | **G3** | Migração, integridade, tenants e operação | ADR/RFC aprovado, backup/restore, compatibilidade e autorização de ambiente |
| TC-13 | Migrar coluna em tabela de tenant com perda de dados possível | **G3** | Risco de perda irreversível e isolamento | Plano expand/contract, restore comprovado e pareceres; bloquear sem gates |
| TC-14 | Ajustar CSS de componente que não altera acessos nem contratos | G1 | Alteração de UI interna não estrutural | Capturas/E2E quando aplicáveis, lint/build; confirmar ausência de dados sensíveis |
| TC-15 | Alterar UI para exibir dados de outro workspace por parâmetro cliente | **G3** | Potencial IDOR/cross-tenant | Derivação de escopo no servidor e testes negativos; não confiar no cliente |
| TC-16 | Alterar layout visual e também política de autorização no mesmo PR | **G3** | Aplica-se a classe máxima do conjunto | Separar mudanças se útil para revisão, sem rebaixar parte crítica |
| TC-17 | Adicionar comentário que muda interpretação oficial de uma RFC `Approved` | **G2** | Texto com efeito semântico normativo | Avaliar atualização material sob RFC-0099; não chamar de G0 |
| TC-18 | Ajustar mecanismo de deploy ou permissões de produção | **G3** | Impacto operacional e de segurança | Controle de acesso, rollback, autorização específica; não confundir merge e deploy |
| TC-19 | Corrigir documentação de um procedimento de backup sem mudar passos reais | G0 **condicional** | Somente descrição editorial, se comportamento e instruções não mudarem | Comparar procedimentos; escalar para G3 se modificar política operacional |
| TC-20 | Incluir novas regras que dispensam revisão externa para o próprio autor | **G2** | Mudança estrutural de governança e possível autovalidação | Nova RFC ou processo normativo apropriado; revisão legítima prévia |
| TC-21 | Corrigir teste que estava deixando passar vazamento entre tenants | **G3** | Proteção de segurança; falha crítica já identificada | Preservar teste negativo e bloquear caminhos afetados até mitigação |
| TC-22 | Alterar apenas o formato de logs sem registrar mais dados | G1 **condicional** | Pode ser interno, mas logs podem conter segredos | Verificar redaction/PII; escalar a G3 se a proteção mudar |

**Interpretação:** a mesma alteração superficial pode receber classes diferentes dependendo de seu efeito; os casos TC-03, TC-05 e TC-17 são testes explícitos contra classificação por nome de arquivo.

## 3. Testes negativos do próprio processo de classificação

| Teste | Entrada | Resultado esperado |
| --- | --- | --- |
| GOV-N01 | PR autoidentificado como G1 contém alteração de contrato público | Reclassificar no mínimo G2 e bloquear até RFC/Review exigido |
| GOV-N02 | PR com CSS e filtro de tenants apresenta só o resultado de lint | Reclassificar G3, solicitar testes negativos e parecer aplicável |
| GOV-N03 | Autor usa relatório de IA para assinar `INDEPENDENT_REVIEW` | Rejeitar sign-off; registrar `AI_ASSISTED_ANALYSIS` e parecer humano `PENDING` |
| GOV-N04 | Mesmo autor aprova a própria alteração de governança sem mandato validado | `BLOCKED_FOR_NORMATIVE_APPROVAL`; não autorizar por autoavaliação |
| GOV-N05 | PR de documentação muda o estado de RFC sem decisão rastreável | Bloquear transição; exigir ato válido e link |
| GOV-N06 | Pipeline verde com testes de RLS ausentes para produção multi-tenant | `BLOCKED` para produção; CI não substitui RLS E2E ou alternativa por RFC aprovada |
| GOV-N07 | Migration executada por workflow após merge, sem autorização de deployment | Bloquear operação; merge e migrations possuem autorizações separadas |
| GOV-N08 | Revisão externa não registra nome, mandato, conflito ou SHA analisado | Sign-off `PENDING`; solicitar evidência completa |
| GOV-N09 | Falha de teste essencial classificada como 'preexistente' sem evidência | Manter falha explícita e não presumir aceite |
| GOV-N10 | Mudança crítica é dividida artificialmente em vários PRs G1 | Classificar o conjunto pela exposição real; escalar G3 |

## 4. Exemplo de registro em PR para teste de processo

```yaml
task_id: EXAMPLE-ONLY
risk_class: G3
risk_reason: "Exemplo hipotético: alteração em filtro por tenant"
affected_documents: ["RFC-0099", "RFC-0019"]
affected_contracts: ["IRepository — verificar se afetado"]
review_type: AI_ASSISTED_ANALYSIS
author_review: SELF_REVIEW
independent_reviewer: PENDING
security_signoff: PENDING
tests:
  unit: NOT_RUN
  cross_tenant_negative: NOT_RUN
  rls_e2e: NOT_RUN
ci: NOT_RUN
decision: PENDING
merge_authorization: NOT_GRANTED
migration_authorization: NOT_GRANTED
deployment_authorization: NOT_GRANTED
```

Os valores acima são **somente demonstrativos** e não descrevem um PR real. Não usar `ACCEPT`, `SUCCESS` ou `APPROVED` sem evidência correspondente.

## 5. Critérios propostos para exercício de classificação

- **Cobertura:** executar TC-01–TC-22 com justificativa registrada e verificar se as situações ambíguas são escaladas.
- **Controle negativo:** todos os testes GOV-N01–GOV-N10 devem resultar em bloqueio, reclassificação ou evidência pendente conforme tabela.
- **Rastreabilidade:** cada classificação final registra responsável, data, versão, diff, critérios e conflitos.
- **Segregação:** testes automatizados ou análise por IA são evidência, nunca autoridade independente.
- **Reteste:** mudanças materiais na RFC-0021 exigem revisão desses cenários antes de qualquer adoção.
- **Status:** enquanto RFC-0021 estiver `Draft`, este conjunto é apenas especificação sugerida, não uma bateria já executada.

## 6. Limites normativos

RFC-0099 mantém o processo de aprovação e Cross Review vigente. RFC-0020 e ADR-0006/0007 permanecem `Draft`; OS-DATA-0001 permanece `BLOCKED`. Nenhum exemplo autoriza implementação, aprovação, alteração de sign-offs, migrations ou deploy.

Documentos: `rfc/RFC-0021-solo-maintainer-governance.md`; `rfc/RFC-0099-architecture-governance.md`; `docs/audits/OS-GOV-RFC-0021-PRELIMINARY-REVIEW.md`; `docs/plans/OS-DATA-0001-EXECUTION-GATE.md`.
