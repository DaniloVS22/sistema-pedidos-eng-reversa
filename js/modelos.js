// Modelo: representa um produto do cardápio.
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

// Um item do pedido: o produto escolhido e a quantidade.
class ItemPedido {
  constructor(produto, quantidade) {
    this.produto = produto;
    this.quantidade = quantidade;
    this.subtotal = produto.preco * quantidade;
  }
}

// O pedido guarda os itens e sabe somar o próprio total.
class Pedido {
  constructor() {
    this.itens = [];
  }

  adicionarItem(item) {
    this.itens.push(item);
  }

  removerUltimoItem() {
    this.itens.pop();
  }

  // Único lugar onde os subtotais são somados.
  calcularTotal() {
    return this.itens.reduce((soma, item) => soma + item.subtotal, 0);
  }

  limpar() {
    this.itens = [];
  }
}
