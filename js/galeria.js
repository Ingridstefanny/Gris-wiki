const galeria = document.querySelector("#galeria");
const areaslookup = ["Cinza", "Vermelho", "Verde", "Azul", "Amarelo", "Estrelas"];
let area = -1;

// _img_ e um objeto, nao uma imagem em si
function criarImagem(img) {
  const figura = document.createElement("figure");
  
  const imagem = document.createElement("img");
  imagem.setAttribute("src", img.path);
  imagem.setAttribute("alt", img.alt);
  imagem.classList.add("zoomable");
  const legenda = document.createElement("figcaption");
  legenda.textContent = img.caption;
  
  figura.append(imagem, legenda);
  return figura;
}

function criarTitulo(id) {
  area = id;
  
  const divisao = document.createElement("div");
  divisao.classList.add("divisao-areas");
  id !== 7 ? divisao.id = `area-${id}` : divisao.id = `extras`;
  
  const alinhador = document.createElement("div");
  alinhador.classList.add("alinhar");
  const titulo = document.createElement("h1");
  id !== 7 ? titulo.textContent = `Área ${id}: ${areaslookup[id-1]}` : titulo.textContent = `Extras`;
  titulo.classList.add("titulo");
  const imagem = document.createElement("img");
  imagem.setAttribute("src", `img/indicador-area-${id}.png`);
  imagem.classList.add("area-icone");
  
  alinhador.append(titulo, imagem);
  divisao.append(alinhador);
  return divisao;
}

function popularGaleria() {
  imagens.forEach( (imagem) => {
    if (imagem.area !== area) {
      galeria.append(criarTitulo(imagem.area));
    }
    
    galeria.append(criarImagem(imagem));
  });
}

popularGaleria();
