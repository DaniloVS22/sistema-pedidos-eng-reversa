// Ambiente de teste: simula o mínimo do navegador (sem instalar nada).
// Carrega os scripts na mesma ordem em que aparecem no index.html.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..');

function criarElemento() {
  let texto = '';
  return {
    value: '',
    filhos: [],
    appendChild(filho) { this.filhos.push(filho); },
    set innerHTML(html) { texto = String(html); this.filhos = []; },
    get innerHTML() { return texto; },
    set textContent(valor) { texto = String(valor); this.filhos = []; },
    get textContent() { return texto; },
    set innerText(valor) { this.textContent = valor; },
    get innerText() { return this.textContent; }
  };
}

function criarAmbiente() {
  const elementos = {
    produto: criarElemento(),
    qtd: criarElemento(),
    lista: criarElemento(),
    total: criarElemento()
  };
  elementos.total.textContent = 0;

  const armazenado = new Map();
  const alertas = [];
  const contexto = vm.createContext({
    document: {
      getElementById: (id) => elementos[id],
      createElement: () => criarElemento()
    },
    localStorage: {
      setItem: (chave, valor) => armazenado.set(chave, String(valor)),
      getItem: (chave) => (armazenado.has(chave) ? armazenado.get(chave) : null)
    },
    alert: (mensagem) => alertas.push(String(mensagem))
  });

  const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  for (const [, arquivo] of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
    const codigo = fs.readFileSync(path.join(raiz, arquivo), 'utf8');
    vm.runInContext(codigo, contexto, { filename: arquivo });
  }

  const executar = (codigo) => vm.runInContext(codigo, contexto);

  return {
    executar,
    alertas,
    adicionar(produto, qtd) {
      elementos.produto.value = produto;
      elementos.qtd.value = qtd;
      executar('adicionar()');
    },
    finalizar: () => executar('finalizar()'),
    removerUltimo: () => executar('removerUltimo()'),
    lista: () => elementos.lista.filhos.map((li) => li.textContent || li.innerHTML),
    total: () => elementos.total.textContent,
    salvo: (chave) => armazenado.get(chave) ?? null
  };
}

module.exports = { criarAmbiente };
