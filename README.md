# Mundo do Hambúrguer — Site de Pedidos

Site simples (HTML, CSS e JavaScript puro, sem dependências de servidor) para
o cliente montar o pedido e enviar direto pelo WhatsApp da lanchonete.

## Estrutura de pastas

```
o-mundo-do-hamburguer/
├── index.html          → estrutura da página
├── css/
│   └── style.css        → toda a aparência visual (cores, fontes, layout)
├── js/
│   ├── cardapio.js       → dados do cardápio (lanches e bebidas + preços)
│   ├── carrinho.js       → regras do carrinho (adicionar, remover, total)
│   └── app.js            → liga tudo: monta a tela, escuta cliques, gera o pedido
└── assets/               → pasta livre para logo, fotos dos lanches, etc.
```

## Como abrir e testar

Não precisa instalar nada. Basta abrir o arquivo `index.html` duas vezes
clicando nele (abre no navegador). Para testar como ficaria publicado,
o mais simples é usar uma extensão tipo "Live Server" no VS Code, ou rodar
localmente com Python, se tiver instalado:

```
cd o-mundo-do-hamburguer
python3 -m http.server 8000
```

Depois é só acessar `http://localhost:8000` no navegador.

## O que ajustar antes de abrir o negócio

1. **Número do WhatsApp** — em `js/app.js`, na primeira linha depois dos
   comentários, troque:
   ```js
   const NUMERO_WHATSAPP = "5532999999999";
   ```
   pelo número real, com código do país (55) + DDD + número, só dígitos.

2. **Cardápio e preços** — tudo fica em `js/cardapio.js`. Para mudar um preço,
   adicionar um lanche novo, tirar um sabor de suco ou adicionar um tamanho
   de refrigerante, edite só esse arquivo. Os outros arquivos não precisam
   ser tocados.

3. **Nome, cores e fontes** — o nome da lanchonete aparece em `index.html`
   nos elementos `.marca__nome` (topo e rodapé). As cores (dourado, tijolo,
   carvão) e as fontes estão centralizadas no topo do `css/style.css`,
   dentro de `:root`, então dá para trocar a paleta ou a tipografia inteira
   mexendo em poucas linhas.

5. **Endereço, horário e telefone do rodapé** — estão escritos direto em
   `index.html`, dentro da tag `<footer class="rodape">`. São só placeholders
   de exemplo, troque pelos dados reais.

4. **Logo e fotos** — a pasta `assets/` está pronta para receber uma logo ou
   fotos dos lanches. Depois de colocar os arquivos lá, é só referenciar em
   `index.html` (ex.: `<img src="assets/logo.png" alt="Logo">`).

## Como funciona o pedido

- O cliente clica em "Adicionar" nos itens do cardápio.
- O "ticket" (carrinho) na lateral vai somando os itens e o total.
- O cliente preenche nome, telefone, se é retirada ou entrega (com endereço,
  se for entrega) e a forma de pagamento.
- Ao clicar em **"Enviar pedido pelo WhatsApp"**, abre o WhatsApp Web/App já
  com uma mensagem pronta, contendo todos os itens e o total, para o número
  configurado no passo 1.

Nenhum pedido fica salvo automaticamente em banco de dados — hoje o fluxo é
100% via WhatsApp. Se no futuro vocês quiserem salvar pedidos, montar um
painel para a cozinha ou aceitar pagamento online, dá para evoluir esse
mesmo projeto adicionando um back-end (isso já é um passo além do que este
site faz hoje).

## Próximos passos sugeridos (opcional)

- Colocar fotos reais dos lanches nos cards.
- Adicionar horário de funcionamento e endereço físico no rodapé.
- Publicar o site (gratuito) em serviços como Netlify, Vercel ou GitHub Pages
  — é só subir esta pasta inteira.
