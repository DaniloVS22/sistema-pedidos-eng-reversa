const pedido = new Pedido();
const armazenamento = new ArmazenamentoPedido(localStorage);

function adicionar() {
  let produto = document.getElementById("produto").value;
  let qtd = document.getElementById("qtd").value;

  if (qtd == "" || qtd <= 0) {
    alert("Quantidade inválida");
  }

  pedido.adicionarItem(new ItemPedido(ProdutoFactory.criar(produto), qtd));

  atualizarLista();
}

function atualizarLista() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (const item of pedido.itens) {
    let li = document.createElement("li");
    li.textContent = item.produto.nome + " | Qtd: " + item.quantidade + " | R$ " + item.subtotal;
    lista.appendChild(li);
  }

  const total = pedido.calcularTotal();
  document.getElementById("total").innerText = total;
  armazenamento.salvarTotal(total);
}

function finalizar() {
  const totalFinal = CalculadoraPedido.calcularTotalFinal(pedido.calcularTotal());

  alert("Total final: " + totalFinal);
  armazenamento.salvarUltimoPedido(totalFinal);

  limparTudo();
}

function limparTudo() {
  pedido.limpar();

  document.getElementById("lista").innerHTML = "";
  document.getElementById("total").innerText = 0;
}

function removerUltimo() {
  pedido.removerUltimoItem();
  atualizarLista();
}
