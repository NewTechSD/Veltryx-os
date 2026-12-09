# OS-GOV-OWNER-001 — Proposta de governança direta do proprietário

Status: PROPOSTA PARA DECISÃO DO PROPRIETÁRIO (não vigente)  
Data: 2026-12-09  
Relacionados: RFC-0099 (Approved), RFC-0021 (Draft, PR #16), PR #21 (RFC-0022), issues #17, #18 e #22  
Contexto: o usuário declarou que desenvolve e administra o Veltryx OS apenas com assistência de IA, para gestão dos próprios negócios.

## 1. Decisão a ser tomada pelo proprietário

**Proposta:** migrar de uma organização fictícia de revisores/áreas (Architecture Team, Security Team, Platform Team) para um fluxo de **um responsável humano decisor + assistência técnica de IA**. O proprietário decide; ChatGPT/Codex analisam, documentam, implementam e apresentam evidências. Não se simulam pareceres humanos independentes, e **não se exige contratar terceiros apenas para validar decisões internas sobre o software pessoal**, se o proprietário aceitar expressamente essa governança e seus riscos.

**Importante:** esta proposta **modifica requisitos atuais da RFC-0099**, inclusive a obrigatoriedade de Cross Review humano como gate universal e a atribuição de papéis. Portanto **não é subordinada e compatível por mera interpretação**. Exige uma **emenda expressa e rastreável à RFC-0099**, decidida pelo proprietário e identificada como exceção à revisão independente (não como cumprimento fictício do processo anterior).

## 2. Responsabilidades reais

| Papel | Quem exerce | Limite |
| --- | --- | --- |
| Proprietário/decisor humano | Usuário responsável pelo Veltryx OS | Autoriza requisitos, arquitetura, risco aceito, alterações, merge, acesso a dados e deploy separadamente |
| Assistente de arquitetura e revisão | ChatGPT | Pesquisa, análise, opinião técnica e checklist de compatibilidade; pode apontar riscos e recomendar parar; **não é revisor humano independente** |
| Executor técnico | Codex / ChatGPT quando ferramentas permitirem | Implementa tarefas autorizadas, testa, documenta, abre PR; não amplia escopo nem executa produção sem autorização |
| Auditoria técnica automatizada | CI, testes, lint, typecheck, build e ferramentas | Evidência técnica, nunca assinatura humana |

A mesma pessoa pode ser proprietário, maintainer, RFC Owner e Architecture Owner **por decisão expressa**, sem “times” inexistentes. Os conflitos de autoverificação devem ser declarados como `OWNER_SELF_APPROVAL`, não escondidos.

## 3. Processo operacional desejado

```text
Proprietário apresenta objetivo
           |
ChatGPT analisa e propõe plano/risco
           |
Proprietário decide (APROVO / AJUSTAR / RECUSO)
           |
Codex ou ChatGPT implementa em branch isolada
           |
CI e testes + parecer assistido por IA
           |
Proprietário autoriza merge (ação separada)
           |
Proprietário autoriza deploy/migrations (ação separada)
```

Perguntar **apenas decisões materiais**, apresentando recomendação e consequências; não exigir aprovação a cada passo puramente documental ou verificação. Registrar o resultado da decisão do usuário e o contexto quando alterar políticas de segurança ou dados.

## 4. Classes de risco e gates proporcionais

| Classe | Exemplo | Fluxo mínimo proposto |
| --- | --- | --- |
| G0 — Editorial | Texto, documentação sem efeito normativo | Ajustar e verificar diff; registrar mudança; sem revisão formal de terceiros |
| G1 — Interface local | Layout, componentes Admin sem acesso a dados reais | Plano sucinto; autorização de implementação; testes/lint/build; PR; decisão do proprietário para merge |
| G2 — Arquitetura/domínio | RFC, contratos, módulos, novas APIs | RFC/ADR + análise de impacto por IA + aprovação explícita do proprietário; testes de contrato; PR; merge autorizado |
| G3 — Dados reais/segurança/operações | Tenancy, banco, migrations, credenciais, pagamentos, servidores | Modelo de risco, backups/rollback e testes de isolamento, segurança e recuperação; **confirmação explícita separada**, sem usar autorização de domínio para liberar produção |

G2/G3 não exigiriam reviewer humano externo por padrão **se a emenda for expressamente adotada**, mas toda dispensa seria um risco conhecido e assumido pelo proprietário. Para riscos legais, fiscais, regulatórios, médicos ou financeiros especializados, buscar avaliação profissional quando necessário.

## 5. Compatibilidade e transparência da mudança

O modelo proposto **não elimina**:
- contratos públicos estáveis e proibição de quebra não revisada;
- limite entre Kernel, Contracts, Runtime, Modules, Admin e Builder;
- testes de segurança, isolamento, recuperação e auditoria;
- obrigação de aprovação específica para `merge`, `migrations` e `deploy`;
- segregação de dados de negócios e terceiros; autorização de acesso;
- bloqueio atual de `RFC-0020`, `ADR-0006`, `ADR-0007` e `OS-DATA-0001` **até decisões próprias**.

Ele **substituiria**, após a decisão formal e emenda, o gate de segundo revisor humano por revisão técnica documentada e **decisão explícita do proprietário**, sem afirmar independência inexistente.

A alteração seria **prospectiva** (a partir do commit de adoção); PRs anteriores não recebem aprovação retroativa. As issues #17/#18/#22 podem ser resolvidas como `SUPERSEDED_BY_OWNER_GOVERNANCE` se os objetivos antigos deixarem de ser necessários **após a vigência**; não fechar/alterar hoje com esse argumento.

## 6. Plano concreto de adoção (somente após decisão do proprietário)

1. Registrar a decisão expressa do proprietário: aceita centralizar autoridade, dispensar revisão externa obrigatória e assumir responsabilidade pelos riscos, mantendo CI e autorização separada para produção.
2. Preparar uma emenda **v1.1** da `RFC-0099` com cláusulas substitutas de ownership, Cross Review e aprovação para mantenedor único, mais regra de precedência e vigência.
3. Atualizar a `RFC-0021` para ser o procedimento de execução detalhado desse modelo; alinhar `AGENTS.md` e checklists.
4. Revisar o diff/documentação e publicar o registro de decisão com commit/PR; nenhuma aprovação externa fictícia.
5. Somente depois de adotar a emenda, deliberar individualmente RFC-0022/FIN-002B, com os testes de preview e sem banco ou produção automática.

**A preparação desta proposta não equivale à aprovação ou à implementação da mudança de governança.**

## 7. Pergunta de decisão ao proprietário

> **Você aprova oficialmente o modelo de mantenedor único: você como decisor final, ChatGPT/Codex como apoio técnico, sem Cross Review humano independente obrigatório, preservando testes e suas autorizações separadas para merge, migrations e deploy? E autoriza preparar e publicar a emenda correspondente à RFC-0099 para sua confirmação final?**

Esta decisão precisa ser explícita porque muda uma regra atualmente `Approved`. Não impor novo requisito de revisor para **formular** esta emenda; a incompatibilidade deve ser documentada de forma transparente.
