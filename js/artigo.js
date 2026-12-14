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

const id = new URLSearchParams(window.location.search).get("id");
const artigo = artigos.find((a) => a.id === id);

if (!artigo) {
    document.querySelector("#titulo").textContent = "Artigo não encontrado";
} else {
    const tituloTexto = artigo.titulo ?? "";
    document.title = `${tituloTexto || "Artigo"} | Wiki GRIS`;
    document.querySelector("#titulo").textContent = tituloTexto;
    document.querySelector("#resumo").textContent = artigo.resumo ?? "";

    const imagem = document.querySelector("#imagem");
    if (artigo.imagem) {
        imagem.src = artigo.imagem;
        imagem.alt = tituloTexto;
        imagem.onerror = () => { imagem.hidden = true; };
    } else {
        imagem.hidden = true;
    }

    const corpo = document.querySelector("#texto");
    if (Array.isArray(artigo.texto)) {
        artigo.texto.forEach((paragrafo) => {
            const p = document.createElement("p");
            p.textContent = paragrafo;
            corpo.append(p);
        });
    }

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
    }
}
