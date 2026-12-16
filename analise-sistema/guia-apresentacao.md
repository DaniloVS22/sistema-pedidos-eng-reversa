# Guia de apresentação

Tempo sugerido: 8 a 10 minutos.

| # | Mostrar | Falar |
|---|---|---|
| 1 | Site aberto (ou `01-inicio-desktop.png`) | É uma pizzaria de Boa Viagem; analisei sem ver o código |
| 2 | `README.md`, tabela de marcas | Separei o que vi, o que deduzi e o que proponho |
| 3 | `03-categoria-pizzas-m.png` e `05-categoria-porcoes.png` | Loja fechada: pizza bloqueia na lista, porções não |
| 4 | `07-busca-frango.png` | A busca usa `POST` sem recarregar: isso é AJAX |
| 5 | `arquitetura.md`, Parte 2 | Cliente-servidor em PHP; o banco é suposição |
| 6 | `modelagem.png` | Categoria agrupa produtos; carrinho é composto de itens |
| 7 | `analise.md`, Parte 7 | Citar três problemas: regra de fechado, bibliotecas repetidas, imagens 404 |
| 8 | `comparacao.md` | Didático é só navegador; real tem servidor e painel |
| 9 | `arquitetura.md`, Parte 8, e `melhorias.md` | MVC com serviços; Factory e Singleton |
| 10 | `analise.md`, Parte 10 | Dá para modelar sem código, mas como hipótese |

## Perguntas prováveis

**Como sabe que é PHP?** Há endereços `.php` e o cookie se chama `PHPSESSID`.

**Como sabe que usa MySQL?** Não sei. É só uma suposição comum para PHP.

**O sistema usa MVC ou Singleton?** Não dá para saber de fora. Indiquei onde caberiam.

**Por que não fez um pedido de teste?** É um negócio real e estava fechado. Não enviei pedido nem dados.

**Por que herança em `ItemCardapio`?** Produto e combo têm nome e preço e podem entrar no carrinho.

**Composição ou agregação?** `ItemCarrinho` some junto com o carrinho (composição). O produto continua
existindo sem a categoria atual (agregação).

**Por que o carrinho não é Singleton aqui?** Há muitos clientes ao mesmo tempo; cada um tem o seu.

## Antes de apresentar

Se a loja estiver aberta, o site mostrará mais telas que as analisadas. Diga que a análise é de
16/12/2026, com a loja fechada.
