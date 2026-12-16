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
