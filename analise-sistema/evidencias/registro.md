# Registro de observação

- **Sistema:** https://tropykalypizzaselanches.com.br/ (Pizzaria Tropykaly Tibiquari)
- **Data:** quarta-feira, 16/12/2026, por volta de 14h30 (UTC−3)
- **Ferramenta:** Playwright, navegador em 1366×900 e em 390×844 (celular)
- **Condição:** a loja informava **"Estamos Fechados! Não funcionamos Hoje!"**

## Limites respeitados

Nenhum item foi adicionado, nenhum pedido foi enviado, nenhum dado pessoal foi informado, a área
"Painel Sistema" não foi acessada e o bloqueio de loja fechada não foi contornado.
Foram feitas apenas navegação, busca por "frango" e leitura de arquivos que o site entrega ao navegador.

## Capturas

| Arquivo | O que mostra |
|---|---|
| `01-inicio-desktop.png` | Página inicial, categorias e selo "FECHADO" |
| `02-inicio-completa.png` | Página inicial inteira |
| `03-categoria-pizzas-m.png` | Categoria de pizza bloqueada |
| `05-categoria-porcoes.png` | Categoria que abre mesmo com a loja fechada |
| `06-produto-observacoes.png` | Página de produto bloqueada |
| `07-busca-frango.png` | Busca por nome com resultados |
| `08-combos.png` | Seção de combos e imagem quebrada de "Porções" |
| `09-promocoes.png` | Após clicar em "Promoções": nada muda |
| `10-carrinho-lateral-vazio.png` | Carrinho lateral; primeira letra da mensagem cortada |
| `11-carrinho-vazio-volta-ao-inicio.png` | `carrinho` vazio redireciona para o início |
| `12-inicio-celular.png` | Versão em tela de celular |
| `13-refrigerantes-4-itens.png` | Lista com 4 itens (o início anuncia 5) |

A numeração 04 não é usada (captura descartada por repetir a página inicial).

## Categorias

| Categoria | Itens anunciados | Itens listados | Com a loja fechada | Link do item começa com |
|---|---|---|---|---|
| Pizzas P / M / G / GG | 34 / 34 / 35 / 35 | não observável | **bloqueada** | não observável |
| Brotinho | 36 | 36 | abre | `observacoes-` |
| Esfirras Salgadas | 27 | 27 | abre | `observacoes-` |
| Esfirras Doces | 7 | 7 | abre | `observacoes-` |
| Sanduíches | 27 | 27 | abre | `adicionais-` |
| Hambúrgueres Artesanais | 24 | 24 | abre | `observacoes-` e `adicionais-` |
| Sucos | 12 | 12 | abre | `adicionais-` |
| Vitaminas | 10 | 10 | abre | `adicionais-` |
| Refrigerantes | 5 | **4** | abre | `adicionais-` e `observacoes-` |
| Porções | 2 | 2 | abre | `observacoes-` |

São 13 categorias (288 itens anunciados) e 12 combos (R$ 38,00 a R$ 48,00). A página de cada um dos 12 combos
foi verificada e estava bloqueada. Nas 9 categorias abertas, foi testado um produto de cada: todos bloqueados.

## Fatos técnicos visíveis no navegador

**Servidor e sessão**
- Cabeçalho `Server: Apache`, resposta HTML sem cache.
- Endereços `.php` (`index.php`, `manifest.php`) e cookie `PHPSESSID`.
- Cookie `PHPSESSID` sem os atributos `HttpOnly` e `Secure`.
- `localStorage` e `sessionStorage` vazios.

**Requisições AJAX observadas**
- `POST js/ajax/listar-itens-carrinho-icone.php`
- `POST js/ajax/listar-itens-carrinho.php`
- `POST js/ajax/buscar_produtos.php` (`buscar=frango`)

**Endereços citados no código entregue ao navegador (não executados)**
- `excluir-carrinho.php`, `mudar-quant-carrinho.php`, `editar-obs-carrinho.php`,
  `listar-adc-carrinho.php`, `listar-grades-carrinho.php`

**Trechos relevantes**
- Com o carrinho vazio, `listar-itens-carrinho.php` devolve HTML contendo `<script>window.location='index'</script>`.
- O cliente confere a exclusão comparando o texto `"Excluido com Sucesso"`.
- O código do carrinho cita uma variável `id_mesa`.

**Aplicativo instalável**
- `manifest.php` e `sw.js`. O *service worker* responde primeiro pelo cache e inclui `index.php` na lista.

**Bibliotecas na página inicial**
- jQuery 3.2.1 **e** 1.11.0.
- Bootstrap 5.2.0-beta1, 4.0.0 e um arquivo local incluído duas vezes.
- `nice-select.js` e `assets/js/main.js` incluídos duas vezes; 23 folhas de estilo.

**Erros no console**
- `$(...).meanmenu is not a function`
- `SwupPreloadPlugin is not defined`

**Arquivos com erro 404**
- três imagens de banner, a imagem da categoria "Porções" e `img/video.jpg`.

**Interface**
- Link do Instagram aponta para `https://www.instagram.com//`, sem perfil.
- Nome de produto escrito "Frango Caturiry".
- No celular, o cabeçalho quebra em duas linhas e o selo "FECHADO" cobre parte da tela.
