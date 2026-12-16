# 2. Diagramas de classes (UML)

## 2.1 Modelo extraído do código original

O código original **não possui classes**. O diagrama abaixo é uma reconstrução por engenharia reversa:
mostra os conceitos que já existem implicitamente e a quais funções e variáveis correspondem.

```mermaid
classDiagram
    class Pedido {
        <<implícito: variáveis globais>>
        +Array itens
        +Number total
        +adicionar()
        +removerUltimo()
        +calcularTotal() Number
        +finalizar()
        +limparTudo()
        +atualizarLista()
        +salvarTotal()
    }
    class ItemPedido {
        <<implícito: objeto literal>>
        +String produto
        +String qtd
        +Number subtotal
    }
    class Produto {
        <<implícito: cadeia de if>>
        +String nome
        +Number preco
    }
    Pedido "1" *-- "0..*" ItemPedido : contém
    ItemPedido "0..*" ..> "1" Produto : usa nome e preço
```

## 2.2 Modelo proposto (implementado na refatoração)

```mermaid
classDiagram
    class Produto {
        +String nome
        +Number preco
    }
    class ProdutoFactory {
        <<factory>>
        +Object PRECOS$
        +criar(nome) Produto$
    }
    class ItemPedido {
        +Produto produto
        +Number quantidade
        +Number subtotal
    }
    class Pedido {
        +ItemPedido[] itens
        +adicionarItem(item)
        +removerUltimoItem()
        +calcularTotal() Number
        +limpar()
    }
    class CalculadoraPedido {
        +calcularDesconto(total) Number$
        +calcularTaxa(total) Number$
        +calcularTotalFinal(total) Number$
    }
    class ArmazenamentoPedido {
        +Storage storage
        +salvarTotal(total)
        +salvarUltimoPedido(valor)
    }
    class PedidoView {
        +lerFormulario() Object
        +mostrarPedido(pedido)
        +limpar()
        +alertar(mensagem)
    }
    class GerenciadorPedido {
        <<singleton>>
        -GerenciadorPedido instancia$
        +Pedido pedido
        +PedidoView view
        +ArmazenamentoPedido armazenamento
        +getInstance() GerenciadorPedido$
        +adicionar()
        +removerUltimo()
        +finalizar()
        +limparTudo()
        +atualizar()
    }

    ProdutoFactory ..> Produto : cria
    ItemPedido "0..*" --> "1" Produto
    Pedido "1" *-- "0..*" ItemPedido
    GerenciadorPedido "1" *-- "1" Pedido
    GerenciadorPedido "1" *-- "1" PedidoView
    GerenciadorPedido "1" *-- "1" ArmazenamentoPedido
    GerenciadorPedido ..> ProdutoFactory : usa
    GerenciadorPedido ..> ItemPedido : cria
    GerenciadorPedido ..> CalculadoraPedido : usa
```
