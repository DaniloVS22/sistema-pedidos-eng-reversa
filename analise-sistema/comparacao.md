# Parte 5 — Comparação entre sistema real e didático

- **Real:** Pizzaria Tropykaly, visto apenas por fora (parte das conclusões é inferida).
- **Didático original:** branch `main` do repositório, com o código completo à vista.

## Comparação principal

| Critério | Didático original | Sistema real |
|---|---|---|
| Arquitetura | uma página e um `script.js`; só navegador **[Observado]** | cliente-servidor em PHP com AJAX e PWA **[Inferido]** |
| Coesão | baixa: `adicionar()` lê a tela, valida, define preço e cria o item | um endereço por ação (boa); respostas misturam HTML e script (baixa) |
| Acoplamento | alto: regras dependem do DOM e de variáveis globais | tela depende de textos do servidor e de várias bibliotecas |
| Organização | 3 arquivos de código | pastas por tipo (`js/ajax`, `assets`, `sistema`) e muitos arquivos repetidos |
| Flexibilidade | produto novo exige mudar HTML e `if` | **[Inferido]** produtos e categorias cadastrados pelo painel |
| Dados | variáveis e `localStorage` | sessão no servidor e, provavelmente, banco de dados |
| Escala | 4 produtos | 13 categorias, 288 itens anunciados e 12 combos |

## Principais diferenças

1. **Onde ficam as regras.** No didático, tudo roda no navegador e pode ser alterado pelo usuário.
   No real, há um servidor, que pode (e deve) validar preços e horário.
2. **Origem do cardápio.** No didático está escrito no código. No real vem do servidor.
3. **Complexidade do pedido.** O didático tem produto e quantidade. O real tem categorias, combos,
   adicionais, opções e observações.
4. **Regras do negócio.** O didático tem desconto e taxa fixos. O real controla funcionamento da loja;
   taxas e descontos não puderam ser observados.
5. **Problemas.** No didático são propositais e todos visíveis. No real são efeitos de evolução e
   manutenção, e só parte aparece de fora.

## Complemento — nossa versão refatorada

Branch `melhoria-sistema` (atividade 1). Consulta: `git show melhoria-sistema:js/gerenciadorPedido.js`.

| Critério | Didático refatorado | O que o sistema real poderia aproveitar |
|---|---|---|
| Arquitetura | camadas: modelo, criação, regra, dados, tela e controle | separar controller, service e acesso a dados |
| Coesão | um arquivo por responsabilidade | respostas que só levem dados |
| Acoplamento | só `PedidoView` acessa o DOM | não depender de textos de mensagem |
| Padrões | Factory de produtos e Singleton do pedido | Factory de itens; Singleton só para configuração |
| Testes | 19 testes automatizados | testar regra de horário e cálculo do total |

A refatoração melhora o sistema didático, mas ele continua sem servidor, login, pagamento ou cadastro.
Não é equivalente ao sistema real.
