# AGENTS.md

## Visao

O Veltryx OS e uma plataforma empresarial modular, orientada a metadados, projetada para gerar aplicacoes dinamicas por meio de contratos, Runtime Engine, Builder Visual e modulos independentes.

O objetivo da plataforma e funcionar como um sistema operacional empresarial extensivel, nao como um ERP monolitico.

## Filosofia

- Architecture First.
- Documentation First.
- Metadata First.
- Runtime First.
- Contract First.

## Fluxo

```text
RFC
 |
 v
Owner Cross Review tecnico (IA e testes, com conflito declarado)
 |
 v
Aprovacao humana expressa do proprietario
 |
 v
IMP
 |
 v
Tests
 |
 v
Release
```

## Governanca de mantenedor unico — emenda prospectiva

> **Ativacao:** esta secao acompanha a emenda da RFC-0099 v1.1 no PR #16. **Somente sera normativa quando a emenda for integrada a `main`**. Antes disso, a RFC-0099 v1.0 vigente prevalece.

- O usuario proprietario do Veltryx OS e **decisor humano final** para arquitetura, produto e riscos.
- ChatGPT e Codex prestam **analise tecnica assistida**, executam tarefas autorizadas e documentam verificacoes; **nao** simulam assinatura humana ou reviewer externo.
- Para RFC/ADR/IMP, o `Cross Review` tecnico deve verificar compatibilidade, contratos, dependencia, riscos e seguranca, e pode ser feito pelo proprietario com apoio de IA. Declarar `OWNER_SELF_REVIEW_WITH_AI_ASSISTANCE`; nao alegar `INDEPENDENT_HUMAN_REVIEW`.
- Revisor humano externo deixa de ser requisito **por padrao** apos a vigencia da emenda, salvo obrigacao aplicavel ou decisao adicional do proprietario.
- Registre decisoes materiais do proprietario com objeto, versao/SHA, data e risco. Na falta dessa evidencia, mantenha o status pendente.
- **Aprovacao de escopo, autorizacao de implementacao, autorizacao de merge e autorizacoes de migrations/deploy sao distintas**; nenhuma pode ser inferida automaticamente. Prazos e trabalhos documentais sem efeito operacional podem seguir sem pedir confirmacao a cada passo.
- G0 editorial; G1 interface local; G2 arquitetura/contratos; G3 dados reais, tenancy, credenciais, pagamentos e servidores. Quanto maior o risco, mais evidencia, testes negativos, rollback e autorizacao expressa exigir.
- RFC-0020, ADR-0006/0007 e OS-DATA-0001 permanecem bloqueados ate decisoes especificas, independentemente da emenda.

## Regras

Nenhum agente pode:

- alterar RFCs aprovadas sem processo de governanca;
- criar arquitetura sem RFC;
- quebrar contratos publicos;
- criar dependencias circulares;
- implementar sem RFC aprovada;
- acessar internals de Core, Runtime, Module, Plugin ou Service sem contrato publico;
- substituir ADR por RFC quando a decisao for estrutural;
- tratar metadata visual como autorizacao;
- criar codigo de producao durante tarefas exclusivamente documentais.

## Regras especificas

### Codex

Codex atua principalmente em implementacao, manutencao, validacao, testes e edicao controlada de arquivos.

Codex deve:

- seguir RFCs aprovadas;
- seguir IMPs aprovadas;
- respeitar Dependency Graph;
- criar ou alterar codigo somente quando a tarefa autorizar;
- nao alterar arquitetura durante implementacao;
- reportar divergencias arquiteturais antes de implementar;
- preservar alteracoes existentes de outros autores.

### ChatGPT

ChatGPT atua principalmente em arquitetura, revisao, especificacao, governanca, planejamento e documentacao.

ChatGPT deve:

- priorizar RFC-0099;
- preservar consistencia entre RFCs;
- identificar riscos, ambiguidades e impactos;
- nao inventar implementacao quando a tarefa for arquitetural;
- recomendar ADR quando a decisao for local;
- recomendar RFC quando a decisao for estrutural.

### Outros agentes

Outros agentes devem seguir RFC-0099, Architecture Index, Dependency Graph, Implementation Guide e este documento.

Quando houver conflito, prevalece a ordem oficial definida no Architecture Index.

## Definition of Done

Implementacoes somente serao concluidas quando:

- RFC atendida;
- IMP atendida quando aplicavel;
- testes executados;
- documentacao atualizada;
- revisao tecnica documentada e decisao humana registradas conforme a governanca vigente;
- checklist aprovado;
- contratos preservados;
- nenhuma dependencia proibida introduzida.

