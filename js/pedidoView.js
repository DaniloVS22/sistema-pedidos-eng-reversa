// Tela: único lugar que acessa o DOM.
class PedidoView {
  lerFormulario() {
    return {
      produto: document.getElementById("produto").value,
      quantidade: document.getElementById("qtd").value
    };
  }

  mostrarPedido(pedido) {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (const item of pedido.itens) {
      const li = document.createElement("li");
      li.textContent = `${item.produto.nome} | Qtd: ${item.quantidade} | R$ ${item.subtotal}`;
      lista.appendChild(li);
    }

    document.getElementById("total").innerText = pedido.calcularTotal();
  }

  limpar() {
    document.getElementById("lista").innerHTML = "";
    document.getElementById("total").innerText = 0;
  }

  alertar(mensagem) {
    alert(mensagem);
  }
}
