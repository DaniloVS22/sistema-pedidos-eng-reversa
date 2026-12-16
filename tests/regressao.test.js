// Testes de regressão: descrevem o que o sistema faz visto de fora.
// Foram escritos sobre o código ORIGINAL e passaram sem mudança após a refatoração.
// Só o último teste foi alterado depois, junto com a correção da quantidade inválida.
const test = require('node:test');
const assert = require('node:assert/strict');
const { criarAmbiente } = require('./ambiente');

test('tela começa vazia e nada é salvo', () => {
  const app = criarAmbiente();
  assert.deepEqual(app.lista(), []);
  assert.equal(app.total(), '0');
  assert.equal(app.salvo('total'), null);
});

test('cada produto usa o preço correto', () => {
  const precos = { pastel: 5, caldo: 7, refrigerante: 4, suco: 6 };
  for (const [produto, preco] of Object.entries(precos)) {
    const app = criarAmbiente();
    app.adicionar(produto, '1');
    assert.deepEqual(app.lista(), [`${produto} | Qtd: 1 | R$ ${preco}`]);
  }
});

test('adicionar itens atualiza lista, total e localStorage', () => {
  const app = criarAmbiente();
  app.adicionar('pastel', '2');
  app.adicionar('caldo', '1');
  assert.deepEqual(app.lista(), ['pastel | Qtd: 2 | R$ 10', 'caldo | Qtd: 1 | R$ 7']);
  assert.equal(app.total(), '17');
  assert.equal(app.salvo('total'), '17');
});

// Cenários: [descrição, quantidade de pastéis (R$ 5), extras, valor final]
const finalizacoes = [
  ['sem desconto', '1', [], '5.25'],
  ['limite de 50 não dá desconto', '10', [], '52.5'],
  ['acima de 50 dá 10%', '11', [], '52.25'],
  ['limite de 100 ainda dá 10%', '20', [], '95'],
  ['acima de 100 dá 20%', '19', [['suco', '1']], '85.85'],
  ['arredondamento original', '9', [['suco', '1']], '48.449999999999996']
];

for (const [nome, qtd, extras, esperado] of finalizacoes) {
  test(`finalizar: ${nome}`, () => {
    const app = criarAmbiente();
    app.adicionar('pastel', qtd);
    extras.forEach(([produto, q]) => app.adicionar(produto, q));
    app.finalizar();
    assert.deepEqual(app.alertas, [`Total final: ${esperado}`]);
    assert.equal(app.salvo('ultimoPedido'), esperado);
  });
}

test('finalizar limpa a tela e o próximo pedido começa do zero', () => {
  const app = criarAmbiente();
  app.adicionar('caldo', '2');
  app.finalizar();
  assert.deepEqual(app.lista(), []);
  assert.equal(app.total(), '0');
  assert.equal(app.salvo('total'), '14'); // o original não regrava o total ao limpar
  app.adicionar('suco', '1');
  assert.equal(app.total(), '6');
});

test('finalizar pedido vazio mostra zero', () => {
  const app = criarAmbiente();
  app.finalizar();
  assert.deepEqual(app.alertas, ['Total final: 0']);
  assert.equal(app.salvo('ultimoPedido'), '0');
});

test('removerUltimo retira o último item e recalcula', () => {
  const app = criarAmbiente();
  app.adicionar('pastel', '1');
  app.adicionar('suco', '1');
  app.removerUltimo();
  assert.deepEqual(app.lista(), ['pastel | Qtd: 1 | R$ 5']);
  assert.equal(app.total(), '5');
  assert.equal(app.salvo('total'), '5');
});

test('quantidade decimal é aceita', () => {
  const app = criarAmbiente();
  app.adicionar('pastel', '1.5');
  assert.equal(app.total(), '7.5');
});

test('quantidade inválida alerta e o item NÃO entra (correção)', () => {
  for (const qtd of ['', '0', '-3']) {
    const app = criarAmbiente();
    app.adicionar('pastel', '2');
    app.adicionar('suco', qtd);
    assert.deepEqual(app.alertas, ['Quantidade inválida']);
    assert.deepEqual(app.lista(), ['pastel | Qtd: 2 | R$ 10']);
    assert.equal(app.total(), '10');
    assert.equal(app.salvo('total'), '10');
  }
});
