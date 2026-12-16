# 5. Guia de apresentação

Tempo sugerido: 8 a 10 minutos.

## Roteiro

| # | O que mostrar | Arquivo | O que dizer |
|---|---|---|---|
| 1 | O sistema funcionando | `index.html` | Pedido de pastelaria: adicionar e finalizar |
| 2 | O código original | `git show 228e463:script.js` | Um arquivo fazia tudo: tela, preços, regras e gravação |
| 3 | O defeito encontrado | `adicionar()` original | Alertava, mas sem `return` o item entrava |
| 4 | UML antes e depois | `docs/02-diagramas-uml.md` | Antes não havia classes; o modelo foi reconstruído |
| 5 | Camadas | `docs/03-arquitetura-e-padroes.md` | Um arquivo por responsabilidade |
| 6 | **Factory** | `js/produtoFactory.js`, `criar()` | Só ela sabe criar um `Produto` |
| 7 | **Singleton** | `js/gerenciadorPedido.js`, `constructor` e `getInstance()` | Um único pedido em andamento |
| 8 | Regra de negócio | `js/calculadoraPedido.js` | Desconto e taxa sem depender da tela |
| 9 | Testes | terminal: `node --test` | Mesmos testes antes e depois |
| 10 | Histórico | `git log --oneline` | Cada commit é uma etapa |

GitHub renderiza os diagramas Mermaid; no VS Code é preciso uma extensão de pré-visualização Mermaid.

## Demonstração do Singleton

Abra o `index.html`, pressione F12 e digite no console:

```js
GerenciadorPedido.getInstance() === new GerenciadorPedido()   // true
```

## Demonstração da Factory

```js
ProdutoFactory.criar("suco")     // Produto { nome: 'suco', preco: 6 }
ProdutoFactory.criar("pizza")    // Error: Produto desconhecido: pizza
```

## Siga o caminho de um clique

1. `index.html`: `onclick="adicionar()"`
2. `js/app.js`: pede a instância única
3. `js/gerenciadorPedido.js`, `adicionar()`: valida
4. `js/produtoFactory.js`: cria o produto
5. `js/modelos.js`: cria o `ItemPedido` e guarda no `Pedido`
6. `atualizar()`: `PedidoView` desenha e `ArmazenamentoPedido` grava

## Perguntas prováveis

**Por que Singleton?** Há um só pedido na tela; duas instâncias teriam listas diferentes para a mesma tela.

**Singleton tem desvantagem?** Sim: é um acesso global e pode dificultar testes. Aqui só o `app.js` o usa,
e cada teste cria um ambiente novo.

**É Factory Method?** Não. É uma Simple Factory: um método estático decide o que criar.

**Por que não usar `import`/`export`?** O navegador bloqueia módulos em arquivos abertos por `file://`.
Por isso a ordem das tags `<script>` importa.

**Como adicionar um produto?** Uma linha em `ProdutoFactory.PRECOS` e uma `<option>` no `index.html`.

**O que ainda pode melhorar?** Formatar valores com duas casas, impedir finalizar pedido vazio,
aceitar só quantidades inteiras e criar um botão para remover o último item.
