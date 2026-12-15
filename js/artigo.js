import { artigos } from "./dados.js";

/**
 * Converte URLs do YouTube (watch, youtu.be, shorts, embed) ou IDs para uma URL de embed segura.
 */
function obterUrlEmbedYoutube(valor) {
    if (typeof valor !== "string") return null;

    let texto = valor.trim();
    if (!texto) return null;

    // Caso o campo contenha o snippet <iframe> inteiro, extrai apenas o atributo src.
    if (texto.startsWith("<")) {
        const matchSrc = texto.match(/src=["']([^"']+)["']/i);
        if (!matchSrc) return null;
        texto = matchSrc[1].trim();
    }

    if (/^[a-zA-Z0-9_-]{11}$/.test(texto)) {
        return `https://www.youtube.com/embed/${texto}`;
    }

    let url;
    try {
        url = new URL(texto);
    } catch {
        return null;
    }

    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
        const videoId = url.pathname.slice(1).split("/")[0];
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
        if (url.pathname.startsWith("/embed/")) {
            return url.toString();
        }
        if (url.pathname === "/watch") {
            const videoId = url.searchParams.get("v");
            return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
        }
        if (url.pathname.startsWith("/shorts/")) {
            const videoId = url.pathname.split("/")[2];
            return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
        }
    }

    return null;
}

function criarIframeYoutube(urlEmbed, titulo) {
    const iframe = document.createElement("iframe");
    iframe.width = "560";
    iframe.height = "315";
    iframe.src = urlEmbed;
    iframe.title = titulo ? `${titulo} - YouTube video player` : "YouTube video player";
    iframe.setAttribute("frameborder", "0");
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    return iframe;
}

const idParam = new URLSearchParams(window.location.search).get("id");
const id = idParam ? idParam.replace(/^trilhaSonora-/i, "musica-") : "capitulo-1";
const artigo = artigos.find((a) => a.id === id);

function marcarMenuAtivo(categoria) {
    const prefixosPorCategoria = {
        capitulo: "capitulo-",
        habilidade: "habilidade-",
        simbolismo: "simbolismo-",
        musica: "musica-"
    };
    const prefixo = prefixosPorCategoria[categoria];

    document.querySelectorAll(".menu a").forEach((link) => {
        const href = link.getAttribute("href") ?? "";
        link.classList.toggle("ativo", href === "artigo.html" || href.startsWith("artigo.html?"));
    });

    if (!prefixo) return;

    document.querySelectorAll(".sub-menu a").forEach((link) => {
        const href = link.getAttribute("href") ?? "";
        const ativo = href.includes(`id=${prefixo}`) ||
            (categoria === "musica" && href.includes("id=trilhaSonora-"));
        link.classList.toggle("ativo", ativo);
    });
}

function criarLinkNavegacao(rotulo, item, direcao) {
    if (!item) return null;

    const link = document.createElement("a");
    link.href = `artigo.html?id=${encodeURIComponent(item.id)}`;
    link.textContent = rotulo;
    link.classList.add(`navegacao-${direcao}`);
    return link;
}

function renderizarNavegacao(artigoAtual) {
    const artigosRelacionados = artigos.filter((item) => item.categoria === artigoAtual.categoria);
    const indiceAtual = artigosRelacionados.findIndex((item) => item.id === artigoAtual.id);
    const anterior = artigosRelacionados[indiceAtual - 1];
    const proximo = artigosRelacionados[indiceAtual + 1];

    const navegacao = document.querySelector("#navegacao-fim");
    if (!navegacao) return;

    navegacao.replaceChildren();

    const linkAnterior = criarLinkNavegacao("← Anterior", anterior, "anterior");
    const linkProximo = criarLinkNavegacao("Próximo →", proximo, "proximo");
    if (linkAnterior) navegacao.append(linkAnterior);
    if (linkProximo) navegacao.append(linkProximo);

    navegacao.hidden = !linkAnterior && !linkProximo;
}

if (!artigo) {
    document.querySelector("#titulo").textContent = "Artigo não encontrado";
} else {
    marcarMenuAtivo(artigo.categoria);
    renderizarNavegacao(artigo);

    const tituloTexto = artigo.titulo ?? "";
    document.title = `${tituloTexto || "Artigo"} | Wiki GRIS`;
    document.querySelector("#titulo").textContent = tituloTexto;

    const resumoEl = document.querySelector("#resumo");
    resumoEl.textContent = artigo.resumo ?? "";
    resumoEl.hidden = !artigo.resumo;

    const imagem = document.querySelector("#imagem");
    if (artigo.imagem) {
        imagem.src = artigo.imagem;
        imagem.alt = tituloTexto;
        imagem.onerror = () => { imagem.hidden = true; };
    } else {
        imagem.hidden = true;
    }

    const corpo = document.querySelector("#texto");
    const temTexto = Array.isArray(artigo.texto) && artigo.texto.length > 0;
    if (temTexto) {
        artigo.texto.forEach((paragrafo) => {
            const p = document.createElement("p");
            p.textContent = paragrafo;
            corpo.append(p);
        });
    }
    corpo.hidden = !temTexto;

    const containerVideo = document.querySelector("#video");
    if (containerVideo) {
        const listaVideos = Array.isArray(artigo.videos)
            ? artigo.videos
            : (artigo.video ? [artigo.video] : []);

        listaVideos.forEach((entrada) => {
            const urlEmbed = obterUrlEmbedYoutube(entrada);
            if (urlEmbed) {
                containerVideo.append(criarIframeYoutube(urlEmbed, tituloTexto));
            }
        });

        const temVideo = containerVideo.children.length > 0;
        const somenteVideo = temVideo && !temTexto && !artigo.imagem && !artigo.resumo;
        document.querySelector("main").classList.toggle("somente-video", somenteVideo);
    }
}
