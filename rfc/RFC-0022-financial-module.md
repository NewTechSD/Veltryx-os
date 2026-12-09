# RFC-0022: Módulo Financeiro do Veltryx OS (proposta)

Status: Draft  
Version: 0.1  
Type: Domain / modular architecture proposal — no normative effect  
Owner: Architecture Team — formal designation pending  
Reviewers: Architecture Review, Security and Platform — PENDING  
Created: 2026-12-09  
Depends On: RFC-0001, RFC-0002, RFC-0003, RFC-0004, RFC-0005, RFC-0006, RFC-0011, RFC-0015, RFC-0019, RFC-0099  
Related To: RFC-0020 (Draft), ADR-0006 (Draft), ADR-0007 (Draft), OS-DATA-0001 (BLOCKED)  
Supersedes: None

> **Estado e limites:** esta RFC é uma proposta. Não autoriza implementação de domínio financeiro, dados reais, contas, conectores bancários, cobrança, escrituração, PostgreSQL/Prisma, migrations ou publicação. RFC-0099 continua vigente; RFC-0020, ADR-0006/0007 e OS-DATA-0001 mantêm seus bloqueios. Um PR documental e CI aprovado não significam `Approved`.

## 1. Contexto e problema

O Veltryx OS possui Kernel, Contracts, metadados e Admin Shell. A árvore `modules/` da `main` ainda não possui módulo financeiro de negócio. Precisamos de um domínio financeiro próprio que não transfira regras empresariais ao Kernel nem trate `PersistenceRecordMetadata.tenantId` como fronteira de autorização. A proposta contempla organização financeira **por empresa e por tenant**, com possibilidade futura de relatórios consolidados para grupos econômicos, sem mistura automática de dados ou saldos.

## 2. Objetivos

1. Organizar contas a pagar, contas a receber, caixa, contas financeiras e categorias.
2. Permitir visão de vencimentos, liquidações, fluxo de caixa previsto/realizado e conciliação verificável.
3. Prover auditabilidade e rastreabilidade de alterações financeiras.
4. Definir isolamento por tenant e empresa, com autorização do servidor, `default deny` e princípio do menor privilégio.
5. Prever integrações externas apenas por adaptadores específicos, com consentimento, escopo e idempotência.
6. Preservar contratos de Kernel e manter transações/armazenamento como dependências arquiteturais explícitas.

## 3. Não objetivos do MVP proposto

- Escrituração contábil/fiscal oficial, emissão de nota fiscal, apuração tributária ou substituição de contador;
- Open Finance, Pix, iniciação de pagamento, boletos, gateways ou execução de transferências reais;
- Gestão patrimonial, investimentos, crédito, câmbio, folha de pagamento ou conciliação automática bancária;
- Operações financeiras reais enquanto persistência durável e isolamento obrigatório estiverem bloqueados;
- Alterar interfaces públicas do Kernel ou contratos de `IRepository` sem novo processo de RFC;
- Construir sistema bancário ou conceder acesso a servidores de produção.

## 4. Fronteiras e dependências propostas

```text
             Admin UI / Financial Screens
                        |
                   Financial API
                        |
              Finance Application Layer
                        |
     +------------------+-------------------+
     |                  |                   |
   Policies          Domain             Query/read model
     |                  |                   |
     +------------------+-------------------+
                        |
          Persistence ports / adapters
                        |
       [Durable adapter: BLOCKED pending RFC-0020]
                        
  Kernel (auth context, contracts, modules, DI, events)
      provides capabilities; DOES NOT own business rules
```

O Financeiro será um **módulo de negócio** carregável/observável pelo Module System, não uma dependência interna do Kernel. Nenhum módulo poderá contornar os contratos de serviços, execução, segurança e permissões existentes. O Admin atua como apresentação; não deriva tenant ou autorização somente da URL/cliente.

## 5. Subdomínios e conceitos candidatos

| Entidade | Responsabilidade | Invariante proposta |
| --- | --- | --- |
| Company / Legal Entity | Empresa à qual o lançamento pertence | Pertence a um tenant; nenhuma empresa é inferida pelo cliente |
| Financial Account | Conta de caixa/banco representada internamente | Moeda e empresa explícitas, sem armazenar credenciais bancárias |
| Category / Cost Center | Classificação gerencial opcional | Mesmo escopo de tenant e empresa do lançamento |
| Payable / Receivable | Obrigação a pagar/receber | Valor em unidade monetária inteira menor (ou decimal de precisão fixa aprovado), moeda e vencimento explícitos |
| Settlement | Liquidação total ou parcial | Não exceder saldo aberto sem regra aprovada; não apagar histórico |
| Cash Movement | Movimento realizado no caixa | Proveniência e vínculo à liquidação identificáveis |
| Reconciliation Item | Comparação entre evento importado e lançamento | Sem executar transação externa; duplicatas controladas |
| Audit Record | Evento de mudança sensível | Ator, operação, contexto, instante e versão, sem segredo/PII excessivo |

**Modelo em discussão:** distinguir lançamentos gerenciais de eventos contábeis oficiais. Se for necessário razão de dupla entrada ou contabilidade formal, submeter um desenho específico e sua validação a uma RFC/ADR de domínio; não inventar partida dobrada como fato já aprovado.

## 6. Precisão, moeda, tempo e consistência

- **Proposta:** armazenar quantias em unidades menores inteiras com código ISO 4217 e regra de escala explicitamente versionada, ou selecionar alternativa decimal fixa antes da implementação; evitar `float` em cálculos monetários.
- Datas de vencimento são datas de calendário no fuso da empresa; timestamps de eventos têm instante UTC auditável. Regras de fuso/DST e feriados exigem testes.
- Persistência de liquidação, movimento, saldo e auditoria deve ser atômica; sem transações aprovadas **não** declarar integridade financeira de produção.
- Estados sugeridos: `DRAFT`, `OPEN`, `PARTIALLY_SETTLED`, `SETTLED`, `CANCELLED` (definições/guardas a validar).
- Alterações e reversões devem manter rastro; não apagar liquidações já confirmadas como forma de corrigir saldo.
- Operações críticas exigem controle de concorrência, chave de idempotência e detecção de repetição após timeout.

## 7. Segurança, segregação e privacidade

1. Todos os comandos carregam um `ExecutionContext` confiável, com tenant/empresa/autorização derivados e validados no servidor; identidades e metadados fornecidos pelo cliente não são autoridade.
2. Acesso cross-tenant e cross-company deve retornar negação, inclusive em busca por IDs, listagens, agregações, relatórios, exports e anexos.
3. Permissões candidatas: `finance.read`, `finance.write`, `finance.settle`, `finance.reconcile`, `finance.export`, `finance.admin`; nomes **não constituem contratos aprovados**.
4. Separar criação, aprovação e liquidação em operações de risco; acumulação de papéis precisa ser analisada.
5. Logs e snapshots nunca incluem token bancário, segredo ou informação pessoal além da necessidade operacional.
6. Produção multi-tenant depende de testes negativos e gate de RLS E2E ou alternativa aprovada normativamente; não utilizar in-memory persistence como proteção de tenant.

## 8. Casos de uso do MVP candidato

| Código | Fluxo | Pré-condição principal | Efeito esperado |
| --- | --- | --- | --- |
| FIN-UC-01 | Cadastrar conta financeira | Empresa autorizada | Registro validado, sem conexão bancária |
| FIN-UC-02 | Criar obrigação a pagar/receber | Escopo/valor/moeda/vencimento válidos | Obrigação aberta e auditada |
| FIN-UC-03 | Registrar liquidação parcial | Permissão, saldo e versionamento válidos | Obrigação e caixa atualizados atomicamente |
| FIN-UC-04 | Cancelar/corrigir lançamento | Política de reversão aprovada | Reversão rastreável, sem apagar histórico |
| FIN-UC-05 | Consultar agenda e fluxo de caixa | Leitura autorizada de escopo | Projeção diferenciada de realizado |
| FIN-UC-06 | Exportar relatório financeiro | Permissão de exportação e proteção PII | Conteúdo restrito a empresa/tenant |
| FIN-UC-07 | Registrar correspondência de conciliação manual | Controle contra duplicidade | Reconciliação audível, sem movimento externo |

## 9. Testes obrigatórios candidatos

- Unitários: cálculo monetário sem erro de precisão, datas, transições de estado, liquidação parcial/excessiva, reversões e duplicidade.
- Contratos: dependências do módulo não acessam internals do Kernel nem instanciam ORM em Contracts/Kernel.
- Integração: transação atômica, conflitos concorrentes, idempotência de escrita/retry e falha intermediária sem saldo parcial.
- Segurança: leitura/escrita cross-tenant/cross-company negada; falhas IDOR; RBAC por operação; export e agregação isolados; log sem segredo.
- Operação: migração reversível, backup/restore e isolamento RLS E2E antes de produção onde exigido.
- Observabilidade: eventos de domínio e diagnósticos sem payload financeiro sensível.

Esses testes **não foram implementados nem executados** por esta RFC.

## 10. Integrações e fases

**Fase A — Design:** revisar requisitos de empresas, categorias, responsabilidades, compliance e contratos. Produzir modelos de comando/consulta e testes de mesa. **Autorizável apenas como trabalho documental enquanto os gates existirem.**

**Fase B — Prova local controlada:** somente quando houver RFC/IMP aprovadas, desenvolver regras puras e testes em escopo autorizado, sem simular durabilidade nem acesso real multi-tenant.

**Fase C — Persistência durável:** condicionada à RFC-0020 e ADRs pertinentes `Approved`, provider aprovado, transações, testes negativos e readiness de OS-DATA-0001.

**Fase D — Integrações financeiras reais:** exigir RFC/ADR de integração, segurança de credenciais, webhooks verificados, reconciliação, limites legais/contratuais e autorizações próprias. Não implícita no MVP.

## 11. Compatibilidade e decisões pendentes

| Documento | Análise preliminar | Estado |
| --- | --- | --- |
| RFC-0002/0003/0004/0005/0006 | Financeiro consumirá capabilities via contratos; não estende Kernel diretamente | Cross Review pendente |
| RFC-0011/RFC-0019 | Segurança, autenticação e escopo obrigatório | Modelo de autorização real pendente |
| RFC-0015 | Provider em memória é apenas prova de contrato; não garante tenancy | Sem decisão para produção |
| RFC-0020 / ADR-0006/0007 | Transações, persistência e tenancy durável necessários para operação real | **Draft / BLOCKED** |
| RFC-0099 | Aprovação depende de reviews e owner competente | **Obrigatória, pendente** |

Pontos a deliberar: uma ou várias empresas por tenant; compartilhamento autorizado entre empresas; granularidade de centro de custo; moeda BRL inicial versus multi-moeda; competência para aprovar pagamentos; se saldo deriva de movimentos ou é materializado; retenção de auditoria; obrigações legais aplicáveis ao produto.

## 12. Critérios para avançar de Draft

- [ ] Objetivos e escopo MVP validados por responsável e usuários de negócio.
- [ ] Regras de valor, moeda, datas, empresa, saldos e liquidação definidas de forma inequívoca.
- [ ] Modelo de autorização tenant + empresa formalizado, com cenários negativos.
- [ ] Fronteiras de módulo e compatibilidade com os contratos aprovados revistas.
- [ ] Cross Review real concluído conforme RFC-0099; pareceres e conflitos registrados.
- [ ] Riscos financeiros, jurídicos, fiscais e operacionais identificados.
- [ ] Dependência de RFC-0020/OS-DATA-0001 explicitamente mantida para operações duráveis.
- [ ] Decisão competente e status atualizados em etapa separada e rastreável.

## 13. Decisões propostas, não aprovadas

1. Módulo Financeiro como subdomínio independente de negócio, não como parte interna do Core.
2. Isolamento obrigatório por tenant e empresa em **todas** as consultas e comandos.
3. Operações monetárias sem ponto flutuante e com rastro auditável.
4. Liquidação e movimento atômicos, com idempotência e controle de concorrência.
5. Fluxos iniciais gerenciais sem contabilidade fiscal oficial e sem pagamentos reais.
6. Adiar banco, migrations, conectores e execução real até gates normativos/operacionais.

**Nenhum item constitui autorização de implementação ou implantação.**
