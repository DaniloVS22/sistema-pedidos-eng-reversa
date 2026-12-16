// PADRÃO FACTORY: único lugar do sistema que sabe como criar um Produto.
class ProdutoFactory {
  // Cardápio: para vender um produto novo, inclua uma linha aqui
  // e uma <option> no index.html.
  static PRECOS = {
    pastel: 5,
    caldo: 7,
    refrigerante: 4,
    suco: 6
  };

  static criar(nome) {
    if (!Object.hasOwn(ProdutoFactory.PRECOS, nome)) {
      throw new Error("Produto desconhecido: " + nome);
    }

    return new Produto(nome, ProdutoFactory.PRECOS[nome]);
  }
}
