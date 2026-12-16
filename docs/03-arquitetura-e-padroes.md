# 3. Arquitetura proposta e padrões de projeto

## 3.1 Proposta

Separar o `script.js` em poucos arquivos, um por responsabilidade, sem framework e sem módulos ES
(`import`/`export` não funcionam abrindo o `index.html` por `file://`).

| Camada | Arquivo | Responsabilidade |
|---|---|---|
| Modelo | `js/modelos.js` | `Produto`, `ItemPedido`, `Pedido` |
| Criação | `js/produtoFactory.js` | Criar produtos (**Factory**) |
| Regra | `js/calculadoraPedido.js` | Desconto, taxa e total final |
| Dados | `js/armazenamentoPedido.js` | Gravação no `localStorage` |
| Tela | `js/pedidoView.js` | Ler o formulário e desenhar o pedido |
| Controle | `js/gerenciadorPedido.js` | Coordenar as operações (**Singleton**) |
| Início | `js/app.js` | Ligar os botões ao gerenciador |

```mermaid
flowchart TD
    H[index.html] --> A[app.js]
    A --> G[GerenciadorPedido<br/>Singleton]
    G --> V[PedidoView] --> DOM[(DOM)]
    G --> F[ProdutoFactory]
    G --> P[Pedido / ItemPedido]
    G --> C[CalculadoraPedido]
    G --> R[ArmazenamentoPedido] --> L[(localStorage)]
```

É uma separação em camadas inspirada no MVC, no tamanho que o sistema pede: sem servidor,
banco de dados, interfaces ou injeção de dependência por biblioteca.

## 3.2 Padrão Factory

**Onde:** `js/produtoFactory.js`, usado em `GerenciadorPedido.adicionar()`.

**Por quê:** no original, a criação do produto estava misturada com a leitura da tela, como uma
sequência de `if` com os preços. Agora só a Factory sabe como um `Produto` é criado.

**Antes** (`script.js`):

```js
let preco = 0;

if (produto == "pastel") preco = 5;
if (produto == "caldo") preco = 7;
if (produto == "refrigerante") preco = 4;
if (produto == "suco") preco = 6;

let subtotal = preco * qtd;
```

**Depois** (`js/produtoFactory.js`):

```js
class ProdutoFactory {
  static PRECOS = { pastel: 5, caldo: 7, refrigerante: 4, suco: 6 };

  static criar(nome) {
    if (!Object.hasOwn(ProdutoFactory.PRECOS, nome)) {
      throw new Error("Produto desconhecido: " + nome);
    }
    return new Produto(nome, ProdutoFactory.PRECOS[nome]);
  }
}
```

**Uso:**

```js
new ItemPedido(ProdutoFactory.criar(produto), Number(quantidade))
```

**Ganho:** produto novo exige uma linha no cardápio e uma `<option>` no HTML.

> Tecnicamente é uma **Simple Factory** (um método que decide o que criar). Não é o *Factory Method*
> do GoF, que usa herança; com quatro produtos que só diferem no preço, subclasses seriam exagero.

## 3.3 Padrão Singleton

**Onde:** `js/gerenciadorPedido.js`, obtido em `js/app.js` com `GerenciadorPedido.getInstance()`.

**Por quê:** a tela representa **um** pedido em andamento. No original, esse estado eram duas variáveis
globais que qualquer código podia alterar. Duas instâncias do controle significariam dois pedidos
disputando a mesma lista na tela.

**Antes:**

```js
let itens = [];
let total = 0;

function adicionar() { /* usa e altera as globais */ }
```

**Depois:**

```js
class GerenciadorPedido {
  static #instancia = null;

  constructor() {
    if (GerenciadorPedido.#instancia) {
      return GerenciadorPedido.#instancia;
    }
    this.pedido = new Pedido();
    this.view = new PedidoView();
    this.armazenamento = new ArmazenamentoPedido(localStorage);
    GerenciadorPedido.#instancia = this;
  }

  static getInstance() {
    return GerenciadorPedido.#instancia ?? new GerenciadorPedido();
  }
}
```

**Limites do padrão:** a instância é única **por página aberta** (cada aba tem a sua). Singleton
continua sendo um ponto de acesso global; por isso só o `app.js` o usa, e as demais classes recebem
o que precisam por parâmetro.

## 3.4 Separação de responsabilidades: antes e depois

**Antes**, `atualizarLista()` desenhava, somava e, por meio de `salvarTotal()`, gravava:

```js
for (let i = 0; i < itens.length; i++) {
  let item = itens[i];
  let li = document.createElement("li");
  li.innerHTML = item.produto + " | Qtd: " + item.qtd + " | R$ " + item.subtotal;
  lista.appendChild(li);
  total = total + item.subtotal;
}
document.getElementById("total").innerText = total;
salvarTotal();
```

**Depois**, cada parte faz uma coisa:

```js
// js/gerenciadorPedido.js
atualizar() {
  this.view.mostrarPedido(this.pedido);
  this.armazenamento.salvarTotal(this.pedido.calcularTotal());
}
```

**Duplicação removida:** a soma existia em `atualizarLista()` e em `calcularTotal()`.
Agora existe apenas em `Pedido.calcularTotal()`.

**Regra isolada:** desconto e taxa saíram de `finalizar()` para `CalculadoraPedido`, que não depende
da tela nem do `localStorage`.

## 3.5 Para onde foi cada função original

| Original | Depois |
|---|---|
| `adicionar()` | `adicionar()` em `app.js` → `GerenciadorPedido.adicionar()` |
| `atualizarLista()` | `GerenciadorPedido.atualizar()` + `PedidoView.mostrarPedido()` |
| `salvarTotal()` | `ArmazenamentoPedido.salvarTotal()` |
| `finalizar()` | `finalizar()` → `GerenciadorPedido.finalizar()` + `CalculadoraPedido` |
| `limparTudo()` | `GerenciadorPedido.limparTudo()` + `Pedido.limpar()` + `PedidoView.limpar()` |
| `removerUltimo()` | `removerUltimo()` → `GerenciadorPedido.removerUltimo()` |
| `calcularTotal()` | `Pedido.calcularTotal()` |

Das funções antigas, continuam globais (chamáveis pelo console) `adicionar`, `finalizar` e
`removerUltimo`. As demais viraram métodos.

## 3.6 Mudanças de comportamento (todas intencionais)

| Mudança | Antes | Depois |
|---|---|---|
| Quantidade vazia, zero ou negativa | alertava e adicionava | alerta e **não** adiciona |
| Exibição da quantidade | texto digitado (ex.: `02`) | número (`2`) |
| Produto fora do cardápio (só alterando o HTML) | preço 0 | erro |
| Desenho dos itens | `innerHTML` | `textContent` (mesma aparência) |
