# OS-GOV-OWNER-001 — Decisao do proprietario sobre a governanca do Veltryx OS

**Data da manifestacao:** 2026-12-09  
**Tipo de evidencia:** `OWNER_DECISION_DECLARED_IN_CONVERSATION` — transcricao realizada por assistencia de IA.  
**Responsavel declarado:** Breno Henrique da Silva Santos (identificacao declarada anteriormente pelo responsavel no projeto).  
**Conta administradora no GitHub:** `NewTechSD` (permissao `admin` observada por consulta ao GitHub, sem inferencia de identidade civil a partir da conta).  
**Objeto:** adotar governanca de mantenedor unico para sistema interno de administracao dos negocios, com emenda expressa `RFC-0099 v1.1`.  
**Efeito:** decisao de direcao e autorizacao para **preparar e publicar emenda**; disposicoes normativas **vigentes somente apos merge na `main`**, e nenhum merge/deploy/migration esta autorizado por este registro.

## 1. Fonte e conteudo da autorizacao

O usuario responsavel afirmou que o sistema serve para **administrar seus proprios negocios**, que **somente ele e ChatGPT** trabalham no projeto, que considera desnecessario criar atribuicoes e revisoes humanas ficticias e que quer **ser consultado para tomar as decisoes**. Ao receber pergunta expressa sobre adoção do modelo, respondeu: **“SIM APROVO”**.

Essa resposta aprova expressamente a proposta de que o proprietario seja autoridade final, sem exigencia padrao de revisor humano independente, preservados **analise tecnica assistida, testes e autorizacoes separadas para merge, migrations e deploy**. Também autorizou preparar e publicar a emenda correspondente à RFC-0099 para confirmação final.

**Limite probatorio:** não se trata de assinatura digital, deliberação de um terceiro, revisão independente ou comprovação externa de identidade. A decisão é uma manifestação humana direta na conversa, transcrita pela ferramenta.

## 2. Decisao adotada como diretriz do proprietario

1. **Autoridade:** a pessoa proprietaria toma decisoes finais de produto, arquitetura, implementacao e risco. O proprietario pode acumular responsabilidade de projeto, `Architecture Owner`, `RFC Owner` e mantenedor, declarando o conflito em autorrevisoes.
2. **Apoio tecnico:** ChatGPT/Codex revisam consistencia, evidencias, testes e riscos, mas nao assinarao como revisores humanos ou decisores independentes.
3. **Cross Review:** a obrigacao de analisar contratos, impactos e riscos continua; **dispensa-se um segundo humano externo** por padrao, apos vigencia da emenda v1.1. Rotular como `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE`.
4. **Documentacao e testes:** manter RFC/ADR/IMP quando aplicavel, CI, compatibilidade, modelos de ameacas e testes negativos conforme risco.
5. **Separacao de autorizacoes:** decisão sobre RFC/IMP, execução de código, merge, migrations, deploy e pagamentos reais são decisões diferentes; nenhuma é presumida por outra.
6. **Risco aceito:** autorrevisão sem segundo humano aumenta chance de falhas não identificadas. Para obrigações legais/contratuais/regulatórias e riscos elevados, buscar avaliação adequada quando necessária; nenhuma dispensa pode contrariar exigência externa.
7. **Vigencia e precedencia:** apenas após merge na `main` da emenda `RFC-0099 v1.1`; antes disso, `RFC-0099 v1.0` continua vigente. Nenhuma exceção retroativa.
8. **Reversibilidade:** uma nova decisao expressa pode suspender o modelo e restabelecer revisores externos, preservando historico e auditabilidade.

## 3. Rastreabilidade da mudanca

| Registro | Referencia |
| --- | --- |
| Norma vigente em `main` antes da emenda | `rfc/RFC-0099-architecture-governance.md` v1.0 |
| Emenda escrita e autorizada como diretriz | `rfc/RFC-0099-architecture-governance.md` v1.1 no PR #16 |
| Proposta anterior de mantenedor unico | `rfc/RFC-0021-solo-maintainer-governance.md` (Draft) |
| Fonte anterior de proprietario e autodesignacao | `docs/governance/OS-PHASE-02-ARCHITECTURE-OWNER-DECISION.md` e issue #17 |
| Solicitacoes abertas de revisao do processo anterior | issues #17, #18 e #22 |
| Implementacao bloqueada de dados duraveis | RFC-0020/ADR-0006/0007 e OS-DATA-0001 |

## 4. Status verificavel e pendencias

- [x] Decisão expressa do proprietário tomada na conversa e transcrita.
- [x] Escopo, risco de acumulação de papéis e dispensa de segundo revisor humano descritos.
- [x] Autoriza preparação/publicação em branch e PR para adoção.
- [ ] CI do HEAD que contiver esta declaração confirmado.
- [ ] Merge da emenda em `main` **autorizado separadamente e concluído**.
- [ ] Verificação pós-merge de que `RFC-0099 v1.1` é a norma vigente.
- [ ] Alinhamento posterior das issues/documentos que dependam da nova norma.
- [ ] Decisões individuais para RFC-0022, FIN-002B e eventuais gates de persistência.

**Estado:** `OWNER_DECISION_RECORDED; AMENDMENT_PREPARED; EFFECTIVE_ON_MAIN_MERGE_ONLY`.

**Nenhum ato de revisão humana independente foi fabricado. Nenhuma permissão para código, merge, migrations ou deploy está embutida neste registro.**
