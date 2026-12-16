# Análise do sistema real

Marcas: **[Observado]**, **[Inferido]** e **[Proposta]** (ver [README](README.md#método)).

## Parte 1 — Análise do sistema real

### Objetivo

**[Observado]** Apresentar o cardápio da Pizzaria Tropykaly Tibiquari (Boa Viagem-CE) e permitir
montar um pedido pela internet. A logomarca traz "Delivery Interativo".

### Funcionalidades

| Funcionalidade | Situação |
|---|---|
| Cardápio por categorias, com contagem de itens | **[Observado]** |
| Combos com descrição e preço | **[Observado]** |
| Busca de produto pelo nome, sem recarregar a página | **[Observado]** |
| Aviso de loja fechada e bloqueio de páginas | **[Observado]** |
| Carrinho lateral com subtotal | **[Observado]** (apenas vazio) |
| Página "Resumo do Pedido" | **[Observado]** no código entregue; vazia, volta ao início |
| Contato por WhatsApp e link do Instagram | **[Observado]** |
| Instalação como aplicativo (PWA) | **[Observado]** (botão e *manifest*; não instalado) |
| Alterar quantidade, excluir item, observação | **[Inferido]** pelas funções do código do carrinho |
| Adicionais e escolha de sabor/opção | **[Inferido]** pelos endereços, textos e funções |
| Atendimento em mesa | **[Inferido]** pela variável `id_mesa` |
| Área administrativa | **[Inferido]** pelo link "Painel Sistema" (não acessado) |

### Interação do usuário

**[Observado]**

1. Entra na página inicial e vê categorias, combos e busca.
2. Abre uma categoria e vê a lista de produtos.
3. Toca em um produto. Com a loja fechada, recebe o aviso e, ao confirmar, volta ao início.
4. Pode abrir o carrinho lateral e o botão "Ver carrinho".

**[Inferido]** Com a loja aberta, o fluxo seguiria: produto → adicionais e/ou observações → carrinho →
resumo do pedido → finalização.

### Organização dos produtos

**[Observado]** Dois níveis: **categoria → produto**, mais uma seção separada de **combos**.
São 13 categorias. O tamanho da pizza define a categoria (P, M, G, GG), em vez de ser uma opção do
produto. As abas do topo são "Categorias", "Combos" e "Promoções"; no dia, "Promoções" não tinha conteúdo.

## Parte 3 — Design

Sem o código do servidor, só é possível avaliar o que aparece no navegador.

### Coesão

- **[Observado]** Há um endereço AJAX para cada ação (`excluir-carrinho.php`, `mudar-quant-carrinho.php`,
  `buscar_produtos.php`). **[Inferido]** Isso sugere arquivos com tarefa bem definida: boa coesão.
- **[Observado]** A resposta que lista o carrinho traz junto marcação, funções JavaScript e até um
  redirecionamento. Essa parte tem **baixa coesão**: exibição e comportamento viajam misturados.

### Acoplamento

- **[Observado]** O navegador decide se a exclusão deu certo comparando o texto
  `"Excluido com Sucesso"`. Mudar a mensagem no servidor quebra a tela: acoplamento forte por texto.
- **[Observado]** Os scripts localizam elementos por `id` fixos (`total-carrinho-icone`, `listar-itens-carrinho`).
- **[Observado]** Há duas versões de jQuery e três fontes de Bootstrap na mesma página, o que cria
  dependência da ordem de carregamento.

### Separação de responsabilidades

- **[Observado]** Existe separação entre páginas, endereços AJAX (`js/ajax/`), imagens do painel
  (`sistema/painel/`) e arquivos estáticos.
- **[Observado]** HTML, estilos embutidos e JavaScript aparecem misturados nas páginas.
- **[Inferido]** A regra "loja fechada" parece verificada em cada tipo de página separadamente, pois o
  comportamento muda de uma para outra.

## Parte 6 — Modelagem

![Diagrama de classes](modelagem.png)

Fonte: [modelagem.mmd](modelagem.mmd). É um modelo de **domínio** reconstruído, **não** o código real.
Nomes, tipos e métodos foram escolhidos por nós.

### Entidades, evidências e certeza

| Classe | Certeza | Evidência |
|---|---|---|
| Loja | observado | nome, endereço, telefone e estado "fechado" |
| Categoria | observado | cartões com nome, texto, imagem e "N Itens" |
| Produto | observado | nome, descrição, preço, imagem e busca |
| Combo | observado | seção própria com nome, descrição e preço |
| ItemCardapio | inferido | abstração do que Produto e Combo têm em comum |
| OpcaoGrade | inferido | "(escolha uma opção de sabor)" e `listar-grades-carrinho.php` |
| Adicional | inferido | endereços `adicionais-*` e `listar-adc-carrinho.php` |
| Carrinho, ItemCarrinho | inferido | funções `mudarQuant`, `excluirCarrinho`, `obs` |
| Pedido, Cliente | hipótese | a finalização não foi acessível |

### Relacionamentos e justificativas

| Relação | Multiplicidade | Justificativa |
|---|---|---|
| Loja ◇ Categoria | 1 — 1..* | a loja oferece várias categorias |
| Loja ◇ Combo | 1 — 0..* | pode não haver combos |
| Categoria ◇ Produto | 1 — 1..* | cada lista mostra os produtos da categoria |
| ItemCardapio ◁ Produto, Combo | herança | ambos têm nome, preço e podem ser pedidos |
| Produto → OpcaoGrade | 1 — 0..* | só alguns pedem escolha (ex.: refrigerante) |
| ItemCardapio → Adicional | 0..* — 0..* | um adicional pode servir a vários itens |
| Carrinho ◆ ItemCarrinho | 1 — 0..* | composição: o item não existe fora do carrinho |
| ItemCarrinho → ItemCardapio | 0..* — 1 | cada linha é de um item do cardápio |
| Carrinho → Pedido | 1 — 0..1 | só vira pedido se for finalizado |
| Cliente → Pedido | 1 — 0..* | um cliente pode pedir várias vezes |

Os métodos vêm das ações vistas na tela ou citadas no código do navegador. `Int`, `Decimal` e os demais
tipos são suposições usuais.

## Parte 7 — Problemas identificados

São problemas visíveis de fora. **Não** avaliamos banco de dados, segurança do servidor nem a
organização interna do código PHP, pois não há evidência.

| # | Fato **[Observado]** | Possível efeito **[Inferido]** | Tipo |
|---|---|---|---|
| 1 | As categorias de pizza são bloqueadas já na lista; as outras 9 abrem e o bloqueio só aparece na página do produto (testado um por categoria) | A regra de loja fechada está espalhada; difícil manter igual | arquitetura |
| 2 | jQuery e Bootstrap em versões diferentes e arquivos repetidos | Conflitos, lentidão e manutenção arriscada | acoplamento |
| 3 | Dois erros de JavaScript na página inicial | Algum recurso visual não funciona | manutenção |
| 4 | Cinco imagens com erro 404 | Cardápio com aparência incompleta | manutenção |
| 5 | "Refrigerantes" anuncia 5 itens e lista 4 | Contagem e lista parecem usar critérios diferentes | manutenção |
| 6 | Sucesso identificado por texto; listagem devolve script | Mudança no servidor quebra a tela | acoplamento |
| 7 | *Service worker* prioriza o cache e inclui `index.php` | Cardápio ou estado "aberto/fechado" podem ficar desatualizados | arquitetura |
| 8 | Cookie de sessão sem `HttpOnly` e `Secure` | Proteção da sessão menor do que poderia ser | segurança |
| 9 | Mensagem cortada no carrinho, layout apertado no celular, Instagram sem perfil, "Caturiry" | Prejudica a experiência | interface |

O item 1 pode ser uma decisão da loja. O que se pode afirmar é que o comportamento é diferente entre
categorias. O item 7 foi lido no código, mas seu efeito não foi reproduzido.

## Parte 10 — Reflexão crítica

### É possível modelar um sistema sem ver o código?

**Sim, em parte.** A interface, os endereços e o código entregue ao navegador permitem reconstruir o
domínio e o fluxo. Não permitem saber como o servidor está organizado, como o banco foi modelado ou
quais padrões foram usados. Por isso o modelo é uma **hipótese fundamentada**, que deve ser corrigida
se surgirem novas informações. Nesta análise isso ficou claro: com a loja fechada, "Pedido" e
"Cliente" não puderam ser confirmados.

### Qual a importância da modelagem?

Ela organiza o que foi descoberto, mostra relações que não aparecem olhando tela por tela, serve de
linguagem comum entre a equipe e ajuda a decidir mudanças antes de programar. Também revela lacunas:
ao desenhar as multiplicidades percebemos o que ainda não sabíamos.

### Qual a diferença entre sistema real e sistema didático?

O didático tem poucos arquivos, quatro produtos fixos e problemas colocados de propósito. O real tem
centenas de itens, servidor, sessão, imagens cadastradas, regras de funcionamento, bibliotecas de
terceiros e usuários em vários aparelhos. Nele, os problemas convivem com um sistema que precisa
continuar vendendo, então melhorar exige cuidado e etapas pequenas.
