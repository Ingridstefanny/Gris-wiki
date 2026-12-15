// Importação dos módulos compartilhados

import { artigos } from "./dados.js";
import { renderizar } from "./componentes.js";

// Selecionando os elementos do HTML

const listaArtigos = document.querySelector("#lista-artigos");
const formulario = document.querySelector("#form-pesquisa");
const campoBusca = document.querySelector("#buscar-artigos");
const categorias = document.querySelector("#categorias");
const botaoVerTodos = document.querySelector("#ver-todos");
const tituloDestaques = document.querySelector("#titulo-destaques");
const mensagemPesquisa = document.querySelector("#mensagem-pesquisa");

// Nomes das categorias

const nomesCategorias = {
    capitulo: "Capítulos",
    habilidade: "Habilidades",
    simbolismo: "Simbolismo",
    musica: "Trilha sonora"
};

// Artigos em destaque

const idsDestaque = [
    "capitulo-1",
    "capitulo-2",
    "habilidade-2",
    "habilidade-4",
    "simbolismo-5",
    "musica-1"
];

const destaques = artigos.filter(artigo =>
    idsDestaque.includes(artigo.id)
);

// Função para obter o resumo de cada artigo

function obterResumo(artigo) {

    if (Array.isArray(artigo.resumo)) {
        return artigo.resumo.join(" ");
    }

    if (artigo.resumo) {
        return artigo.resumo;
    }

    if (artigo.categoria === "musica") {
        return "Ouça esta faixa da trilha sonora de GRIS.";
    }

    return artigo.texto?.[0] ?? "Conheça mais sobre GRIS.";
}

// Componente reutilizável de card

function criarCardInicio(artigo) {

    const card = document.createElement("article");
    card.classList.add("card-artigo");

    // Imagem

    const imagem = document.createElement("img");

    imagem.src = artigo.imagem || "img/Inicio.avif";
    imagem.alt = artigo.imagem ? artigo.titulo : "";
    imagem.loading = "lazy";

    imagem.addEventListener("error", function () {
        imagem.src = "img/Inicio.avif";
        imagem.alt = "";
    }, { once: true });

    // Container do conteúdo

    const conteudo = document.createElement("div");
    conteudo.classList.add("card-conteudo");

    // Categoria

    const categoria = document.createElement("span");
    categoria.classList.add("card-categoria");
    categoria.textContent = nomesCategorias[artigo.categoria];

    // Título

    const titulo = document.createElement("h4");
    titulo.textContent = artigo.titulo;

    // Resumo

    const resumo = document.createElement("p");
    resumo.textContent = obterResumo(artigo);

    // Link para o artigo

    const link = document.createElement("a");

    link.href = `artigo.html?id=${encodeURIComponent(artigo.id)}`;

    link.textContent = artigo.categoria === "musica"
        ? "Ouvir música →"
        : "Ler artigo →";

    // Montando o card

    conteudo.append(categoria, titulo, resumo, link);
    card.append(imagem, conteudo);

    return card;
}

// Renderizando os artigos em destaque

renderizar(destaques, listaArtigos, criarCardInicio);