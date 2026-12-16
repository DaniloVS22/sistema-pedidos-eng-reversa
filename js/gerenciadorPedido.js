// PADRÃO SINGLETON: existe um único gerenciador e, portanto, um único pedido em andamento.
class GerenciadorPedido {
  static #instancia = null;

  constructor() {
    // Mesmo usando "new" de novo, o que volta é a instância já criada.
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

  adicionar() {
    const { produto, quantidade } = this.view.lerFormulario();

    if (quantidade == "" || quantidade <= 0) {
      this.view.alertar("Quantidade inválida");
      return;
    }

    this.pedido.adicionarItem(new ItemPedido(ProdutoFactory.criar(produto), Number(quantidade)));
    this.atualizar();
  }

  removerUltimo() {
    this.pedido.removerUltimoItem();
    this.atualizar();
  }

  finalizar() {
    const totalFinal = CalculadoraPedido.calcularTotalFinal(this.pedido.calcularTotal());

    this.view.alertar("Total final: " + totalFinal);
    this.armazenamento.salvarUltimoPedido(totalFinal);
    this.limparTudo();
  }

  limparTudo() {
    this.pedido.limpar();
    this.view.limpar();
  }

  atualizar() {
    this.view.mostrarPedido(this.pedido);
    this.armazenamento.salvarTotal(this.pedido.calcularTotal());
  }
}
