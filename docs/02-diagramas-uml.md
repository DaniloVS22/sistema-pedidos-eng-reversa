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
