/*
  carrinho.js
  -----------
  Regras do carrinho de pedidos: adicionar item, remover, mudar quantidade
  e calcular o total. Não mexe em HTML nem em tela — só em dados.
*/

class Carrinho {
  constructor() {
    this.itens = []; // cada item: { chave, nome, detalhe, precoUnitario, quantidade }
  }

  // Gera uma chave única pro item (dois "X-Tudo" iguais viram 1 item só,
  // mas "Coca 350ml" e "Coca 600ml" são itens diferentes)
  _chave(nome, detalhe) {
    return `${nome}__${detalhe || ""}`;
  }

  adicionar({ nome, detalhe = "", precoUnitario }) {
    const chave = this._chave(nome, detalhe);
    const existente = this.itens.find((item) => item.chave === chave);

    if (existente) {
      existente.quantidade += 1;
    } else {
      this.itens.push({ chave, nome, detalhe, precoUnitario, quantidade: 1 });
    }
  }

  alterarQuantidade(chave, delta) {
    const item = this.itens.find((item) => item.chave === chave);
    if (!item) return;

    item.quantidade += delta;
    if (item.quantidade <= 0) {
      this.remover(chave);
    }
  }

  remover(chave) {
    this.itens = this.itens.filter((item) => item.chave !== chave);
  }

  esvaziar() {
    this.itens = [];
  }

  totalItens() {
    return this.itens.reduce((soma, item) => soma + item.quantidade, 0);
  }

  totalPreco() {
    return this.itens.reduce(
      (soma, item) => soma + item.quantidade * item.precoUnitario,
      0
    );
  }

  estaVazio() {
    return this.itens.length === 0;
  }
}
