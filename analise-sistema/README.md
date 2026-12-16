# Engenharia reversa de um sistema real — Pizzaria Tropykaly

**Aluno:** Danilo Vieira da Silva
**Curso:** Análise e Desenvolvimento de Sistemas — IFCE Campus Boa Viagem
**Disciplina:** Arquitetura de Sistemas — Prof. Dr. Renato William Rodrigues de Souza
**Sistema analisado:** https://tropykalypizzaselanches.com.br/
**Data da observação:** 16/12/2026

## Método

Análise de **caixa-preta**: sem acesso ao código do servidor. Foram observados a interface e o que o
site entrega publicamente ao navegador (HTML, JavaScript, requisições e cabeçalhos).

Para não misturar fato com suposição, os documentos usam três marcas:

| Marca | Significado |
|---|---|
| **[Observado]** | Visto diretamente; há captura ou registro |
| **[Inferido]** | Conclusão provável a partir do que foi visto |
| **[Proposta]** | Sugestão de melhoria |

No diagrama, `hipótese` marca o que não pôde ser visto de forma alguma.

## Principal limitação

A loja estava **fechada** no dia. Páginas de produto, pizzas e combos estavam bloqueados, e o carrinho
só pôde ser visto vazio. Adição de itens, escolha de sabores e finalização **não foram observadas**.

## Cobertura das dez partes

| Parte | Tema | Onde está |
|---|---|---|
| 1 | Análise do sistema real | [analise.md](analise.md#parte-1--análise-do-sistema-real) |
| 2 | Arquitetura | [arquitetura.md](arquitetura.md#parte-2--arquitetura-provável) |
| 3 | Design | [analise.md](analise.md#parte-3--design) |
| 4 | Padrões de projeto | [arquitetura.md](arquitetura.md#parte-4--padrões-de-projeto) |
| 5 | Comparação com o sistema didático | [comparacao.md](comparacao.md) |
| 6 | Modelagem | [analise.md](analise.md#parte-6--modelagem) e [modelagem.png](modelagem.png) |
| 7 | Problemas identificados | [analise.md](analise.md#parte-7--problemas-identificados) |
| 8 | Proposta de arquitetura | [arquitetura.md](arquitetura.md#parte-8--proposta-de-arquitetura) |
| 9 | Aplicação de padrões | [melhorias.md](melhorias.md#parte-9--aplicação-de-factory-e-singleton) |
| 10 | Reflexão crítica | [analise.md](analise.md#parte-10--reflexão-crítica) |

## Outros arquivos

- [modelagem.mmd](modelagem.mmd) — fonte Mermaid do diagrama
- [evidencias/registro.md](evidencias/registro.md) — capturas e fatos técnicos
- [guia-apresentacao.md](guia-apresentacao.md) — roteiro de apresentação
- [descricao-pull-request.md](descricao-pull-request.md) — texto para o Pull Request
