// Testes dos padrões de projeto (Factory e Singleton).
const test = require('node:test');
const assert = require('node:assert/strict');
const { criarAmbiente } = require('./ambiente');

test('Factory cria um Produto com nome e preço', () => {
  const app = criarAmbiente();
  assert.equal(app.executar('ProdutoFactory.criar("caldo") instanceof Produto'), true);
  assert.equal(app.executar('ProdutoFactory.criar("caldo").nome'), 'caldo');
  assert.equal(app.executar('ProdutoFactory.criar("caldo").preco'), 7);
});

test('Factory recusa produto que não está no cardápio', () => {
  const app = criarAmbiente();
  assert.throws(() => app.executar('ProdutoFactory.criar("pizza")'), /Produto desconhecido: pizza/);
  assert.throws(() => app.executar('ProdutoFactory.criar("toString")'), /Produto desconhecido/);
});

test('todas as opções da tela existem na Factory', () => {
  const fs = require('node:fs');
  const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
  const opcoes = [...html.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]);
  const app = criarAmbiente();
  assert.equal(opcoes.length, 4);
  for (const opcao of opcoes) {
    assert.equal(app.executar(`ProdutoFactory.criar("${opcao}").nome`), opcao);
  }
});

test('Singleton devolve sempre a mesma instância', () => {
  const app = criarAmbiente();
  assert.equal(app.executar('GerenciadorPedido.getInstance() === GerenciadorPedido.getInstance()'), true);
  assert.equal(app.executar('new GerenciadorPedido() === GerenciadorPedido.getInstance()'), true);
});

test('Singleton compartilha um único pedido', () => {
  const app = criarAmbiente();
  app.adicionar('pastel', '2');
  assert.equal(app.executar('new GerenciadorPedido().pedido.itens.length'), 1);
  assert.equal(app.executar('GerenciadorPedido.getInstance().pedido.calcularTotal()'), 10);
});
