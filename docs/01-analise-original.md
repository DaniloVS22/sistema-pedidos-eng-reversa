# 1. Engenharia reversa do sistema original

**Aluno:** Danilo Vieira da Silva
**Disciplina:** Arquitetura de Sistemas — IFCE Campus Boa Viagem
**Professor:** Dr. Renato William Rodrigues de Souza
**Base analisada:** branch `main`, commit `228e463`

Esta análise foi escrita **antes** de qualquer alteração no código.

## 1.1 Estrutura do repositório

| Arquivo | Papel |
|---|---|
| `index.html` | Tela única: seleção de produto, quantidade, botões, lista e total |
| `script.js` | Toda a lógica (dados, regras, tela e persistência) |
| `style.css` | Estilos visuais |
| `README.md` | Enunciado da atividade |

Não há dependências, processo de build, testes ou template de Pull Request. A única branch é a `main`.
O sistema roda abrindo o `index.html` no navegador.

## 1.2 Funcionalidades observadas

1. Escolher um produto e informar a quantidade.
2. Adicionar o item ao pedido (lista na tela e total atualizado).
3. Finalizar o pedido: calcula desconto e taxa, mostra um alerta, grava o valor e limpa a tela.
4. Gravar no `localStorage` o total parcial (`total`) e o último pedido (`ultimoPedido`).

## 1.3 Funções de `script.js`

| Função | O que faz | Chamada por |
|---|---|---|
| `adicionar()` | Lê o formulário, valida, define o preço, cria o item e atualiza a tela | botão **Adicionar** |
| `atualizarLista()` | Redesenha a lista, recalcula o total e chama `salvarTotal` | `adicionar`, `removerUltimo` |
| `salvarTotal()` | Grava `total` no `localStorage` | `atualizarLista` |
| `finalizar()` | Calcula desconto e taxa, alerta, grava `ultimoPedido` e limpa | botão **Finalizar Pedido** |
| `limparTudo()` | Zera os itens, o total e a tela | `finalizar` |
| `removerUltimo()` | Remove o último item | **ninguém** (não há botão) |
| `calcularTotal()` | Soma os subtotais | **ninguém** |

## 1.4 Dados e entidades

| Dado | Onde fica | Conteúdo |
|---|---|---|
| `itens` | variável global | lista de `{ produto, qtd, subtotal }` |
| `total` | variável global | soma dos subtotais |
| `localStorage.total` | navegador | último total parcial |
| `localStorage.ultimoPedido` | navegador | valor final do último pedido |

Os dois valores do `localStorage` são gravados, mas **nunca lidos** pelo sistema.

Entidades identificadas (existem como ideia, não como classes):

- **Produto** — nome e preço, escondidos em uma sequência de `if`.
- **Item do pedido** — produto, quantidade e subtotal.
- **Pedido** — a lista de itens e o total, representados por variáveis globais.

| Produto | Preço |
|---|---|
| pastel | R$ 5 |
| caldo | R$ 7 |
| refrigerante | R$ 4 |
| suco | R$ 6 |

## 1.5 Regras de negócio

- `subtotal = preço × quantidade`
- Desconto: 20% se `total > 100`; senão 10% se `total > 50`; senão nenhum.
- Taxa de 5% sobre o total **sem** desconto.
- `totalFinal = total − desconto + taxa`

## 1.6 Arquitetura atual

Script único e procedural, com estado global e eventos ligados direto no HTML (`onclick`).
Não há camadas: a mesma função mexe na tela, aplica regra de negócio e altera dados.

```mermaid
flowchart LR
    U[Usuário] --> H[index.html<br/>onclick]
    H --> S[script.js<br/>formulário + preços + regras<br/>+ tela + armazenamento]
    S --> D[DOM]
    S --> L[(localStorage)]
    S <--> G[(itens e total<br/>globais)]
```

## 1.7 Problemas encontrados

| Problema | Evidência no código | Consequência |
|---|---|---|
| Baixa coesão | `adicionar()` lê a tela, valida, define preço, cria item e redesenha | Uma função com vários motivos para mudar |
| Alto acoplamento | Regras usam `document.getElementById` e globais | Não dá para testar uma regra sem a tela |
| Falta de separação de responsabilidades | `atualizarLista()` desenha, soma e ainda persiste | Efeitos colaterais escondidos |
| Duplicação | O total é somado em `atualizarLista()` e em `calcularTotal()` | Duas versões da mesma regra |
| Criação espalhada | Preços em quatro `if`; item montado como objeto literal | Novo produto exige mexer na lógica |
| Estado global | `itens` e `total` podem ser alterados por qualquer código | Sem controle de acesso aos dados |
| Código não utilizado | `removerUltimo()` e `calcularTotal()` | Confunde a leitura |

## 1.8 Comportamentos verificados no navegador

Testado abrindo o `index.html` original (`file://`) em um navegador controlado por Playwright.

| Ação | Resultado real |
|---|---|
| 2 pastéis + 1 caldo | total `17`, `localStorage.total = 17` |
| Quantidade vazia | alerta "Quantidade inválida" **e o item é adicionado** (`Qtd:  \| R$ 0`) |
| Quantidade -3 | alerta **e o item é adicionado** com subtotal `-12`; total caiu de 17 para 5 |
| Quantidade 0 | alerta **e o item é adicionado** |
| `removerUltimo()` pelo console | remove o último item |
| Finalizar com total 5 | `Total final: 5.25` |
| Finalizar com total 55 | `Total final: 52.25` |
| Finalizar com total 140 | `Total final: 119` |
| Finalizar pedido vazio | `Total final: 0`, e `ultimoPedido` é sobrescrito com `0` |

### Defeito principal

`adicionar()` mostra o alerta de quantidade inválida, mas não tem `return`, então continua a execução.

### Outras observações

- Valores finais podem sair sem arredondamento: com total 51 o alerta mostra `48.449999999999996`.
- Quantidades decimais (ex.: `1.5`) são aceitas.
- Após finalizar, `localStorage.total` continua com o valor do pedido anterior.
- Pela regra de desconto, um total de 100 paga `95` e um total de 101 paga `85.85`.
  É uma característica da regra de negócio, não um erro de programação; será mantida.
- A lista é montada com `innerHTML`. Hoje os valores vêm de um `select` e de um campo numérico,
  então não há falha explorável pela tela, mas é uma prática frágil.
