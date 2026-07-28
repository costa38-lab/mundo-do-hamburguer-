/*
  cardapio.js
  -----------
  Aqui fica só o "estoque" do cardápio: nomes, descrições e preços.
  Pra mudar um preço, adicionar um lanche novo ou tirar algo do menu,
  é só mexer neste arquivo — não precisa tocar no resto do código.
*/

const CARDAPIO = {
  lanches: [
    {
      id: "hamburguer",
      nome: "Hambúrguer",
      descricao: "Pão, carne, alface e tomate.",
      preco: 12.0,
    },
    {
      id: "x-burguer",
      nome: "X-Burguer",
      descricao: "Pão, carne, queijo, alface e tomate.",
      preco: 15.0,
    },
    {
      id: "x-egg",
      nome: "X-Egg",
      descricao: "Pão, carne, queijo, ovo, alface e tomate.",
      preco: 16.0,
    },
    {
      id: "x-bacon",
      nome: "X-Bacon",
      descricao: "Pão, carne, queijo, bacon, alface e tomate.",
      preco: 18.0,
    },
    {
      id: "x-tudo",
      nome: "X-Tudo",
      descricao: "Pão, carne, queijo, ovo, bacon, alface e tomate.",
      preco: 22.0,
    },
  ],

  // Bebidas que têm mais de um tamanho (ex.: Coca-Cola)
  bebidasComTamanho: [
    {
      id: "coca-cola",
      nome: "Coca-Cola",
      tamanhos: [
        { rotulo: "350ml (lata)", preco: 5.0 },
        { rotulo: "600ml", preco: 8.0 },
        { rotulo: "1L", preco: 10.0 },
        { rotulo: "2L", preco: 14.0 },
      ],
    },
  ],

  // Bebidas com sabores à escolha (ex.: Del Valle)
  bebidasComSabor: [
    {
      id: "suco-del-valle",
      nome: "Suco Del Valle (290ml)",
      preco: 6.0,
      sabores: ["Uva", "Laranja", "Manga"],
    },
  ],

  // Bebidas simples, tamanho único, sem variação
  bebidasSimples: [
    { id: "guarana", nome: "Guaraná Antarctica (350ml)", preco: 5.0 },
    { id: "fanta", nome: "Fanta Laranja (350ml)", preco: 5.0 },
  ],
};
