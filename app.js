/*
  app.js
  ------
  Monta o cardápio na tela, escuta os cliques e mantém o "ticket"
  (o carrinho) atualizado. Ao final, gera o pedido pronto para
  enviar no WhatsApp da lanchonete.
*/

// Troque pelo número real da lanchonete (com DDI 55 + DDD, só números)
const NUMERO_WHATSAPP = "5532999999999";

const carrinho = new Carrinho();

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// ---------- Montagem do cardápio ----------

function montarLanches() {
  const container = document.getElementById("lista-lanches");

  CARDAPIO.lanches.forEach((lanche) => {
    const card = document.createElement("article");
    card.className = "card-item";
    card.innerHTML = `
      <div class="card-item__topo">
        <h3>${lanche.nome}</h3>
        <span class="card-item__preco">${formatarPreco(lanche.preco)}</span>
      </div>
      <p class="card-item__desc">${lanche.descricao}</p>
      <button class="botao-add" type="button">Adicionar</button>
    `;

    card.querySelector(".botao-add").addEventListener("click", () => {
      carrinho.adicionar({ nome: lanche.nome, precoUnitario: lanche.preco });
      atualizarTicket();
    });

    container.appendChild(card);
  });
}

function montarBebidas() {
  const container = document.getElementById("lista-bebidas");

  // Bebidas com tamanho (Coca-Cola)
  CARDAPIO.bebidasComTamanho.forEach((bebida) => {
    const card = document.createElement("article");
    card.className = "card-item";

    const opcoesTamanho = bebida.tamanhos
      .map((t, i) => `<option value="${i}">${t.rotulo} — ${formatarPreco(t.preco)}</option>`)
      .join("");

    card.innerHTML = `
      <div class="card-item__topo">
        <h3>${bebida.nome}</h3>
      </div>
      <label class="card-item__campo">
        Tamanho
        <select class="select-tamanho">${opcoesTamanho}</select>
      </label>
      <button class="botao-add" type="button">Adicionar</button>
    `;

    card.querySelector(".botao-add").addEventListener("click", () => {
      const select = card.querySelector(".select-tamanho");
      const tamanho = bebida.tamanhos[select.value];
      carrinho.adicionar({
        nome: bebida.nome,
        detalhe: tamanho.rotulo,
        precoUnitario: tamanho.preco,
      });
      atualizarTicket();
    });

    container.appendChild(card);
  });

  // Bebidas com sabor (Del Valle)
  CARDAPIO.bebidasComSabor.forEach((bebida) => {
    const card = document.createElement("article");
    card.className = "card-item";

    const opcoesSabor = bebida.sabores
      .map((sabor) => `<option value="${sabor}">${sabor}</option>`)
      .join("");

    card.innerHTML = `
      <div class="card-item__topo">
        <h3>${bebida.nome}</h3>
        <span class="card-item__preco">${formatarPreco(bebida.preco)}</span>
      </div>
      <label class="card-item__campo">
        Sabor
        <select class="select-sabor">${opcoesSabor}</select>
      </label>
      <button class="botao-add" type="button">Adicionar</button>
    `;

    card.querySelector(".botao-add").addEventListener("click", () => {
      const select = card.querySelector(".select-sabor");
      carrinho.adicionar({
        nome: bebida.nome,
        detalhe: `sabor ${select.value}`,
        precoUnitario: bebida.preco,
      });
      atualizarTicket();
    });

    container.appendChild(card);
  });

  // Bebidas simples
  CARDAPIO.bebidasSimples.forEach((bebida) => {
    const card = document.createElement("article");
    card.className = "card-item";
    card.innerHTML = `
      <div class="card-item__topo">
        <h3>${bebida.nome}</h3>
        <span class="card-item__preco">${formatarPreco(bebida.preco)}</span>
      </div>
      <button class="botao-add" type="button">Adicionar</button>
    `;

    card.querySelector(".botao-add").addEventListener("click", () => {
      carrinho.adicionar({ nome: bebida.nome, precoUnitario: bebida.preco });
      atualizarTicket();
    });

    container.appendChild(card);
  });
}

// ---------- Ticket (carrinho) ----------

function atualizarTicket() {
  const lista = document.getElementById("ticket-itens");
  const contador = document.getElementById("contador-itens");
  const totalEl = document.getElementById("ticket-total");
  const vazio = document.getElementById("ticket-vazio");
  const botaoFinalizar = document.getElementById("botao-finalizar");

  lista.innerHTML = "";
  contador.textContent = carrinho.totalItens();

  if (carrinho.estaVazio()) {
    vazio.hidden = false;
    botaoFinalizar.disabled = true;
  } else {
    vazio.hidden = true;
    botaoFinalizar.disabled = false;

    carrinho.itens.forEach((item) => {
      const linha = document.createElement("li");
      linha.className = "ticket-linha";
      linha.innerHTML = `
        <div class="ticket-linha__info">
          <span class="ticket-linha__nome">${item.nome}</span>
          ${item.detalhe ? `<span class="ticket-linha__detalhe">${item.detalhe}</span>` : ""}
        </div>
        <div class="ticket-linha__controles">
          <button class="botao-qtd" data-acao="menos" type="button" aria-label="Diminuir quantidade">−</button>
          <span class="ticket-linha__qtd">${item.quantidade}</span>
          <button class="botao-qtd" data-acao="mais" type="button" aria-label="Aumentar quantidade">+</button>
        </div>
        <span class="ticket-linha__subtotal">${formatarPreco(item.precoUnitario * item.quantidade)}</span>
      `;

      linha.querySelector('[data-acao="mais"]').addEventListener("click", () => {
        carrinho.alterarQuantidade(item.chave, 1);
        atualizarTicket();
      });
      linha.querySelector('[data-acao="menos"]').addEventListener("click", () => {
        carrinho.alterarQuantidade(item.chave, -1);
        atualizarTicket();
      });

      lista.appendChild(linha);
    });
  }

  totalEl.textContent = formatarPreco(carrinho.totalPreco());
}

// ---------- Entrega / retirada ----------

function configurarTipoEntrega() {
  const radios = document.querySelectorAll('input[name="tipo-entrega"]');
  const campoEndereco = document.getElementById("campo-endereco");

  radios.forEach((radio) => {
    radio.addEventListener("change", () => {
      campoEndereco.hidden = radio.value !== "entrega" || !radio.checked;
    });
  });
}

// ---------- Finalizar pedido (WhatsApp) ----------

function montarMensagemPedido() {
  const nome = document.getElementById("campo-nome").value.trim();
  const telefone = document.getElementById("campo-telefone").value.trim();
  const tipoEntrega = document.querySelector('input[name="tipo-entrega"]:checked').value;
  const endereco = document.getElementById("campo-endereco-texto").value.trim();
  const pagamento = document.getElementById("campo-pagamento").value;

  let mensagem = `Olá! Quero fazer um pedido no *Mundo do Hambúrguer* 🍔\n\n`;
  mensagem += `*Cliente:* ${nome}\n`;
  mensagem += `*Telefone:* ${telefone}\n`;
  mensagem += `*Entrega:* ${tipoEntrega === "entrega" ? "Entrega" : "Retirada no balcão"}\n`;
  if (tipoEntrega === "entrega") {
    mensagem += `*Endereço:* ${endereco}\n`;
  }
  mensagem += `*Pagamento:* ${pagamento}\n\n`;
  mensagem += `*Pedido:*\n`;

  carrinho.itens.forEach((item) => {
    mensagem += `- ${item.quantidade}x ${item.nome}`;
    mensagem += item.detalhe ? ` (${item.detalhe})` : "";
    mensagem += ` — ${formatarPreco(item.precoUnitario * item.quantidade)}\n`;
  });

  mensagem += `\n*Total: ${formatarPreco(carrinho.totalPreco())}*`;

  return mensagem;
}

function validarFormulario() {
  const nome = document.getElementById("campo-nome").value.trim();
  const telefone = document.getElementById("campo-telefone").value.trim();
  const tipoEntrega = document.querySelector('input[name="tipo-entrega"]:checked').value;
  const endereco = document.getElementById("campo-endereco-texto").value.trim();

  if (!nome || !telefone) {
    alert("Preencha nome e telefone para continuar.");
    return false;
  }
  if (tipoEntrega === "entrega" && !endereco) {
    alert("Informe o endereço de entrega.");
    return false;
  }
  return true;
}

function configurarFinalizacao() {
  const botao = document.getElementById("botao-finalizar");

  botao.addEventListener("click", () => {
    if (carrinho.estaVazio()) return;
    if (!validarFormulario()) return;

    const mensagem = montarMensagemPedido();
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  });
}

// ---------- Início ----------

document.addEventListener("DOMContentLoaded", () => {
  montarLanches();
  montarBebidas();
  configurarTipoEntrega();
  configurarFinalizacao();
  atualizarTicket();
});
