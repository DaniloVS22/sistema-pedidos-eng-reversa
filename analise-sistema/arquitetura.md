# Arquitetura

Marcas: **[Observado]**, **[Inferido]** e **[Proposta]**.

## Parte 2 — Arquitetura provável

**[Inferido]** Aplicação web **cliente-servidor**, com páginas geradas no servidor em **PHP**,
atualizações parciais por **AJAX** e recursos de **PWA**.

| Conclusão | Evidência **[Observado]** | Confiança |
|---|---|---|
| Cliente-servidor | páginas e dados vêm do servidor por HTTP | alta |
| PHP no servidor | `index.php`, `js/ajax/*.php`, cookie `PHPSESSID` | alta |
| Várias páginas, com AJAX | cada categoria é um endereço; carrinho e busca usam `POST` | alta |
| Carrinho guardado no servidor, ligado à sessão | armazenamento do navegador vazio; lista pedida sem parâmetros | média |
| PWA | `manifest.php` e `sw.js` | alta |
| Painel administrativo separado | link para `sistema` e imagens em `sistema/painel/` | média |
| Banco de dados relacional (provavelmente MySQL) | cardápio grande e administrável; combinação comum com PHP | baixa a média |

### Possível divisão em camadas

**[Inferido]**

```mermaid
flowchart TD
    subgraph Navegador
      UI[Páginas HTML + Bootstrap]
      JS[jQuery / AJAX]
      SW[Service worker + cache]
    end
    subgraph Servidor Apache
      PG[Páginas PHP]
      AJ[Scripts js/ajax/*.php]
      ADM[Painel administrativo]
    end
    DB[(Banco de dados<br/>suposto)]
    UI --> JS
    JS -->|POST| AJ
    UI -->|GET| PG
    SW -.intercepta.-> PG
    PG --> DB
    AJ --> DB
    ADM --> DB
```

### Separação de responsabilidades e justificativa

- Apresentação no navegador; regras e dados no servidor.
- **Não é possível afirmar** que o servidor separa regra de negócio e acesso a dados.
  Os nomes dos arquivos sugerem um script por ação, que costuma reunir validação, regra e consulta.
- **Não é possível confirmar MVC.** O endereço sem extensão pode ser apenas reescrita de URL do Apache.

## Parte 4 — Padrões de projeto

### Padrões que o sistema aparenta usar

| Padrão ou estilo | Indício | Certeza |
|---|---|---|
| Cliente-servidor | requisições HTTP | observado |
| Proxy (no *service worker*) | intercepta pedidos e responde pelo cache | observado |
| Observer (eventos) | `addEventListener` e eventos do jQuery | observado |
| Renderização parcial (AJAX) | servidor devolve pedaços de HTML | observado |
| Reutilização de partes da página | mesmo carrinho em várias telas | inferido |
| Um script por operação (*Transaction Script*) | nomes em `js/ajax/` | inferido |

**Factory, Singleton e MVC não podem ser confirmados de fora**, pois dependem do código do servidor.

### Onde poderiam existir ou ser aplicados

| Padrão | Onde faria sentido **[Proposta]** | Problema que resolve |
|---|---|---|
| Factory | criar itens do cardápio (pizza, combo, bebida, lanche) | cada tipo tem escolhas diferentes |
| Singleton | configuração da loja e conexão com o banco em uma requisição | ler horário e abrir conexão uma só vez |
| MVC | todo o fluxo de cardápio, carrinho e pedido | separar tela, controle e regra |

## Parte 8 — Proposta de arquitetura

**[Proposta]** **MVC com uma camada de serviços**, mantendo PHP e o mesmo servidor. Não há motivo
para microsserviços em uma pizzaria.

```mermaid
flowchart TD
    N[Navegador / PWA] --> R[Rotas]
    R --> M[Middleware:<br/>loja aberta?]
    M --> C[Controllers<br/>Cardapio · Carrinho · Pedido]
    C --> V[Views<br/>somente exibição]
    C --> S[Services<br/>CardapioService · CarrinhoService · PedidoService]
    S --> F[ItemCardapioFactory]
    S --> D[Models / Repositories]
    D --> DB[(Banco de dados)]
    P[Painel administrativo] --> S
```

| Componente | Responsabilidade | Exemplo |
|---|---|---|
| View | mostrar dados | lista de categorias |
| Controller | receber a requisição e responder | `CarrinhoController.adicionar` |
| Service | regras de negócio | somar item e adicionais |
| Repository | acesso ao banco | `ProdutoRepository.porCategoria` |
| Middleware | regra comum a várias rotas | bloquear pedido com loja fechada |

Decisões principais:

1. **Uma única regra de loja fechada:** o cardápio continua visível e apenas *adicionar* e *finalizar*
   são bloqueados, sempre no servidor.
2. **Respostas em JSON** com um campo de situação, no lugar de comparar textos.
3. **Total calculado no servidor.** A tela apenas exibe.
