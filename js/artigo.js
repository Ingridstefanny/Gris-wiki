// js/artigo.js
import { artigos } from "./dados.js";

const capitulos = artigos.filter((a) => a.categoria === "capitulo");
const habilidades = artigos.filter((a) => a.categoria === "habilidade");

/** Lê o id da URL (?id=capitulo-1). Sem id, abre o primeiro capítulo. */
function obterIdDaUrl() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (id && id.trim() !== "") return id.trim();
  return capitulos[0]?.id ?? artigos[0]?.id ?? null;
}

/** Monta o menu de capítulos e marca o ativo. */
function montarMenu(idAtivo) {
  const lista = document.getElementById("lista-capitulos");
  if (!lista) return;

  const itens = capitulos.map((cap) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `artigo.html?id=${cap.id}`;
    a.textContent = cap.titulo;
    if (cap.id === idAtivo) {
      a.classList.add("ativo");
      a.setAttribute("aria-current", "page");
    }
    li.append(a);
    return li;
  });

  lista.replaceChildren(...itens);
}

/** Cria o card de uma habilidade com link para o artigo. */
function criarCardArtigo(artigo) {
  const card = document.createElement("article");
  card.classList.add("card");

  const titulo = document.createElement("h3");
  titulo.textContent = artigo.titulo;

  const resumo = document.createElement("p");
  resumo.textContent = artigo.resumo;

  const link = document.createElement("a");
  link.href = `artigo.html?id=${artigo.id}`;
  link.textContent = "Ler artigo";

  card.append(titulo, resumo, link);
  return card;
}

/** Lista as habilidades como cards (exceto a que já está aberta). */
function montarHabilidades(idAtivo) {
  const el = document.getElementById("habilidades");
  if (!el) return;

  const cards = habilidades
    .filter((h) => h.id !== idAtivo)
    .map(criarCardArtigo);

  el.replaceChildren(...cards);
}

function montarImagem(artigo) {
  const img = document.getElementById("artigo-imagem");
  if (!img) return;

  if (!artigo?.imagem) {
    img.hidden = true;
    return;
  }

  img.hidden = false;
  img.alt = artigo.titulo;
  img.onerror = () => { img.hidden = true; }; // esconde se o arquivo não existir
  img.src = artigo.imagem;
}

function preencherArtigo() {
  const tituloEl = document.getElementById("artigo-titulo");
  const resumoEl = document.getElementById("artigo-descricao");
  const subtituloEl = document.getElementById("artigo-subtitulo");
  const textoEl = document.getElementById("artigo-passos");
  if (!tituloEl || !resumoEl || !subtituloEl || !textoEl) return;

  const id = obterIdDaUrl();
  const artigo = artigos.find((a) => a.id === id);

  montarMenu(artigo?.id ?? null);
  montarHabilidades(artigo?.id ?? null);
  montarImagem(artigo);

  if (!artigo) {
    document.title = "Artigo não encontrado";
    tituloEl.textContent = "Artigo não encontrado";
    resumoEl.textContent = "O artigo solicitado não foi encontrado.";
    subtituloEl.hidden = true;
    textoEl.replaceChildren();
    return;
  }

  document.title = artigo.titulo;
  tituloEl.textContent = artigo.titulo;
  resumoEl.textContent = artigo.resumo;

  subtituloEl.hidden = artigo.categoria !== "capitulo";

  const paragrafos = artigo.texto.map((trecho) => {
    const p = document.createElement("p");
    p.textContent = trecho;
    return p;
  });
  textoEl.replaceChildren(...paragrafos);
}

preencherArtigo();