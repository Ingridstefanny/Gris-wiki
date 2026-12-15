export function criarCardArtigo(artigo) {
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

// recebe a função que cria o card (função de alta ordem, aula 7)
export function renderizar(lista, container, criarCard) {
    container.replaceChildren();
    lista.forEach((item) => container.append(criarCard(item)));
}
