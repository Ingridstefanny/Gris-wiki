import { artigos } from "./dados.js";

const id = new URLSearchParams(window.location.search).get("id");
const artigo = artigos.find((a) => a.id === id);

if (!artigo) {
    document.querySelector("#titulo").textContent = "Artigo não encontrado";
} else {
    document.title = `${artigo.titulo} | Wiki GRIS`;
    document.querySelector("#titulo").textContent = artigo.titulo;

    const imagem = document.querySelector("#imagem");
    imagem.src = artigo.imagem;
    imagem.alt = artigo.titulo;
    imagem.onerror = () => { imagem.hidden = true; };

    const corpo = document.querySelector("#texto");
    artigo.texto.forEach((paragrafo) => {
        const p = document.createElement("p");
        p.textContent = paragrafo;
        corpo.append(p);
    });

    document.querySelector("#resumo").textContent = artigo.resumo;
}