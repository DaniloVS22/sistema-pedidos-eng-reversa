// Acesso a dados: único lugar que grava no localStorage.
class ArmazenamentoPedido {
  constructor(storage) {
    this.storage = storage;
  }

  salvarTotal(total) {
    this.storage.setItem("total", total);
  }

  salvarUltimoPedido(valor) {
    this.storage.setItem("ultimoPedido", valor);
  }
}
