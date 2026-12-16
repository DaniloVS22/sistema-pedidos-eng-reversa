# Melhorias propostas

Tudo aqui é **[Proposta]**. Os exemplos são ilustrativos, em JavaScript para facilitar a comparação com
a atividade 1; **não** são o código do site, e a ideia vale igualmente em PHP.

## Melhorias por prioridade

| Prioridade | Melhoria | Problema (Parte 7) |
|---|---|---|
| Alta | Centralizar a regra de loja aberta/fechada no servidor | 1 |
| Alta | Ativar `HttpOnly` e `Secure` no cookie de sessão | 8 |
| Alta | Não guardar em cache fixo a página inicial (buscar na rede primeiro) | 7 |
| Média | Manter uma versão de jQuery e uma de Bootstrap; remover repetições | 2, 3 |
| Média | Responder AJAX em JSON, sem script dentro da resposta | 6 |
| Média | Conferir imagens no cadastro e usar imagem padrão | 4 |
| Média | Usar o mesmo filtro na contagem e na lista | 5 |
| Baixa | Corrigir textos, link do Instagram e layout no celular | 9 |

## Parte 9 — Aplicação de Factory e Singleton

### Factory: criar itens do cardápio

Cada tipo de item exige escolhas diferentes. A Factory concentra essa decisão.

```js
class ItemCardapioFactory {
  static criar(dados) {
    switch (dados.tipo) {
      case "pizza":  return new Pizza(dados);       // tamanho e sabores
      case "combo":  return new Combo(dados);       // itens do conjunto
      case "bebida": return new Bebida(dados);      // opção de sabor ou volume
      case "lanche": return new Lanche(dados);      // adicionais
      default: throw new Error("Tipo desconhecido: " + dados.tipo);
    }
  }
}
```

O `CarrinhoService` usa `ItemCardapioFactory.criar(dados)` sem saber os detalhes de cada classe.
Um tipo novo exige uma classe e um `case`.

### Singleton: configuração da loja

```js
class ConfiguracaoLoja {
  static #instancia = null;

  static getInstance() {
    if (!ConfiguracaoLoja.#instancia) {
      ConfiguracaoLoja.#instancia = new ConfiguracaoLoja();
    }
    return ConfiguracaoLoja.#instancia;
  }

  estaAberta(agora) {
    // consulta os dias e horários cadastrados
  }
}
```

Páginas e serviços passam a perguntar ao mesmo lugar se a loja está aberta.

### Cuidados

- Em PHP, um Singleton dura **apenas uma requisição**. Ele não guarda nada entre um acesso e outro.
- O **carrinho não deve ser Singleton no servidor**: cada cliente tem o seu, ligado à própria sessão.
  Em um servidor que mantém objetos entre requisições, um carrinho único misturaria pedidos.
- Na atividade 1 o Singleton controlava o pedido porque o programa roda inteiro no navegador de uma
  pessoa. Aqui o contexto é outro.
- Se a configuração mudar durante o dia, a instância precisa reler os dados.

## Ordem sugerida

1. Corrigir imagens, textos e cookie (baixo risco).
2. Centralizar a regra de loja fechada.
3. Limpar bibliotecas, testando cada tela.
4. Separar services e controllers aos poucos, começando pelo carrinho.
