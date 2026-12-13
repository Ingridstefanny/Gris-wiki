const galeria = document.querySelector("#galeria");

// _img_ e um objeto, nao uma imagem em si
function criarImagem(img) {
  const figura = document.createElement("figure");
  
  const imagem = document.createElement("img");
  imagem.setAttribute("src", img.path);
  imagem.setAttribute("alt", img.alt);
  imagem.classList.add("zoomable");
  imagem.classList.add("galeria");
  const legenda = document.createElement("figcaption");
  legenda.textContent = img.caption;
  
  figura.append(imagem, legenda);
  return figura;
}

// copia tirada de componentes, importar a original quando os merges tiverem sido feitos
function renderizar(lista, container, criarCard) {
    container.replaceChildren();
    lista.forEach((item) => container.append(criarCard(item)));
}

renderizar(imagens, galeria, criarImagem);
