// Ponto de entrada: liga os botões do index.html ao gerenciador (Singleton).
function adicionar() {
  GerenciadorPedido.getInstance().adicionar();
}

function finalizar() {
  GerenciadorPedido.getInstance().finalizar();
}

// Sem botão na tela (como no original); pode ser chamada pelo console.
function removerUltimo() {
  GerenciadorPedido.getInstance().removerUltimo();
}
