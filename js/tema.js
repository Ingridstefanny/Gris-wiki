// Selecionando o botão de tema
const botaoTema = document.querySelector("#botaotema");

// Função para atualizar o texto do botão
function atualizarBotaoTema() {
    const temaEscuro = document.body.classList.contains("tema-escuro");

    botaoTema.textContent = temaEscuro ? "Tema Claro" : "Tema Escuro";
    botaoTema.setAttribute("aria-pressed", String(temaEscuro));
}

// Verificando se o usuário já escolheu o tema escuro
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
}

// Atualizando o botão ao abrir a página
atualizarBotaoTema();

// Alterando o tema quando o botão for clicado
botaoTema.addEventListener("click", function () {

    document.body.classList.toggle("tema-escuro");

    const temaEscuro = document.body.classList.contains("tema-escuro");

    // Salvando a preferência
    localStorage.setItem("tema", temaEscuro ? "escuro" : "claro");

    atualizarBotaoTema();
});