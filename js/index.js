//lista de frutas de one piece com nome e imagem local
const frutasPiece = [
    {nome: "Gura Gura", imagem: "img/Gura-Gura.jpg"},
    {nome: "Gomu Gomu", imagem: "img/Gomu-Gomu.jpg"},
    {nome: "Magu Magu", imagem: "img/Magu-Magu.jpg"},
    {nome: "Mochi Mochi", imagem: "img/Mochi-Mochi.jpg"},
    {nome: "Ope Ope", imagem: "img/Ope-Ope.jpg"},
    {nome: "Tori Tori", imagem: "img/Tori-Tori-Phoenix.jpg"},
    {nome: "Yami Yami", imagem: "img/Yami-Yami.jpg"},
    {nome: "Yomi Yomi", imagem: "img/Yomi-Yomi.jpg"},
];

//começa todos os votos zerados
const votos = new Array(frutasPiece.length).fill(0);