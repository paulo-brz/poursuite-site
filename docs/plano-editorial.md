# Plano editorial da seção Conteúdos

Uma tarefa agendada publica **um artigo novo a cada 3 dias** até a seção chegar a **20 artigos** (contando os 2 que já existiam em novembro de 2026). Cada execução pega o **primeiro tema da lista abaixo cujo arquivo ainda não existe** em `src/articles/`.

## Regras de conteúdo

- Português do Brasil, para credores (empresas, fundos, pessoas físicas) e advogados. Tom claro, prático e sem juridiquês desnecessário.
- Entre 900 e 1.400 palavras, com subtítulos `##`, listas quando ajudarem e citação exata dos artigos de lei. Nada de jurisprudência inventada: se citar decisão, cite só o que for verificável (súmula, tema repetitivo, número de recurso conferido na fonte oficial).
- Não prometer resultado nem citar casos de clientes. Não falar em percentuais de êxito.
- Terminar com um parágrafo curto que leve ao serviço relacionado (sem tom de anúncio). Nos temas de honorários, levar à página `/honorarios-de-sucumbencia/`.
- Frontmatter igual aos artigos existentes: `title`, `seoTitle` (até 60 caracteres, terminando em ` | Poursuite`), `description` (entre 120 e 155 caracteres), `date` (data do dia da publicação), `related` (chave do serviço) e `image` (a mesma chave do serviço relacionado, salvo indicação).
- O nome do arquivo é o slug indicado abaixo.

## Temas, na ordem

| # | Slug | Título de trabalho | related |
|---|---|---|---|
| 1 | honorarios-sucumbencia-justica-gratuita | Honorários de sucumbência contra quem tem justiça gratuita: dá para cobrar? | recovery |
| 2 | como-vender-honorarios-de-sucumbencia | Como vender honorários de sucumbência: cessão, preço e cuidados | acquisition |
| 3 | prazo-para-cobrar-honorarios-de-sucumbencia | Prazo para cobrar honorários de sucumbência: como não perder o crédito | recovery |
| 4 | cumprimento-de-sentenca-passo-a-passo | Cumprimento de sentença: do trânsito em julgado à penhora | recovery |
| 5 | sisbajud-teimosinha-penhora-online | SISBAJUD e "teimosinha": como funciona a penhora on-line reiterada | investigation |
| 6 | desconsideracao-da-personalidade-juridica | Desconsideração da personalidade jurídica: quando o sócio responde pela dívida | recovery |
| 7 | desconsideracao-inversa | Desconsideração inversa: quando a empresa paga a dívida do sócio | investigation |
| 8 | fraude-a-execucao-e-fraude-contra-credores | Fraude à execução e fraude contra credores: diferenças e como reverter | investigation |
| 9 | prescricao-intercorrente-na-execucao | Prescrição intercorrente na execução: o que é e como evitar | recovery |
| 10 | execucao-de-cedula-de-credito-bancario | Execução de cédula de crédito bancário (CCB): o que o credor precisa saber | recovery |
| 11 | quanto-vale-um-credito-judicial | Quanto vale um crédito judicial? Como se chega ao preço de uma cessão | acquisition |
| 12 | penhora-de-quotas-e-acoes | Penhora de quotas e ações: como alcançar a participação do devedor em empresas | investigation |
| 13 | bem-de-familia-quando-pode-ser-penhorado | Bem de família: quando o imóvel do devedor pode ser penhorado | investigation |
| 14 | due-diligence-de-carteira-de-credito | Compra de carteira de créditos inadimplidos: o que a due diligence precisa olhar | duediligence |
| 15 | credor-estrangeiro-cobrar-divida-no-brasil | Credor estrangeiro: como cobrar uma dívida no Brasil | foreign |
| 16 | homologacao-de-sentenca-estrangeira-stj | Homologação de sentença estrangeira no STJ: o caminho para executar no Brasil | foreign |
| 17 | medidas-atipicas-cnh-passaporte | Medidas atípicas na execução: suspensão de CNH e passaporte | recovery |
| 18 | dividas-do-falecido-espolio-e-herdeiros | Dívidas de quem morreu: como cobrar do espólio e dos herdeiros | investigation |

Quando a seção chegar a 20 artigos, a tarefa agendada para de publicar.
