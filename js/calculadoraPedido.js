// Regras de negócio do fechamento. Não usa tela nem localStorage.
class CalculadoraPedido {
  static calcularDesconto(total) {
    if (total > 100) return total * 0.2;
    if (total > 50) return total * 0.1;
    return 0;
  }

  static calcularTaxa(total) {
    return total * 0.05;
  }

  static calcularTotalFinal(total) {
    return total - CalculadoraPedido.calcularDesconto(total) + CalculadoraPedido.calcularTaxa(total);
  }
}
