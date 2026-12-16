# 4. Testes

## 4.1 Como executar

Requer apenas o [Node.js](https://nodejs.org) (testado na versão 24.16.0). Não há o que instalar.

```bash
node --test
```

O sistema em si **não** precisa de Node: basta abrir o `index.html`.

## 4.2 Como funcionam

`tests/ambiente.js` simula o mínimo do navegador (DOM, `alert` e `localStorage`) e carrega os scripts
na ordem em que aparecem no `index.html`. Assim o **mesmo** teste roda no código original e no refatorado.

- `tests/regressao.test.js` — 14 testes de comportamento.
- `tests/padroes.test.js` — 5 testes de Factory e Singleton.

## 4.3 Resultados por etapa

| Etapa | Commit | Resultado |
|---|---|---|
| Código original | `test: testes de regressao...` | 14 de 14 |
| Factory | `refactor: cria produtos...` | 14 de 14 |
| Modelo, regras e persistência | `refactor: separa modelo...` | 14 de 14 |
| Singleton e tela | `refactor: controla o pedido...` | 14 de 14 |
| Correção da quantidade inválida | `fix: nao adiciona item...` | 14 de 14 (um teste atualizado) |
| Testes dos padrões | `test: testes dos padroes...` | 19 de 19 |

## 4.4 Verificação em navegador real

O `index.html` foi aberto por `file://` em um navegador controlado por Playwright, antes e depois.
O `alert` foi substituído por um registrador para capturar as mensagens. Cenários em sequência:

| Ação | Original | Refatorado |
|---|---|---|
| 2 pastéis + 1 caldo | total 17 | total 17 |
| Suco sem quantidade | alerta e adiciona | alerta, não adiciona |
| Refrigerante -3 | alerta, total cai para 5 | alerta, total segue 17 |
| Suco 0 | alerta e adiciona | alerta, não adiciona |
| `removerUltimo()` | remove o último (total 5) | remove o último (total 10) |
| Finalizar | `Total final: 5.25` | `Total final: 10.5` |
| Finalizar vazio | `Total final: 0` | `Total final: 0` |
| 11 pastéis, finalizar | `52.25` | `52.25` |
| 20 caldos, finalizar | `119` | `119` |

As diferenças em `removerUltimo` e `Finalizar` vêm da correção: os itens inválidos deixaram de entrar.

## 4.5 O que não foi testado

- Outros navegadores (Firefox, Safari) e celulares.
- Aparência visual por comparação de imagens (`style.css` não foi alterado).
- O clique no botão é coberto pela verificação no navegador; os testes automatizados chamam as funções.
