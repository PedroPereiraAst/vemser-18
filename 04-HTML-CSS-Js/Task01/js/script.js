const element = document.getElementById("ano-atual");
const btnAumento = document.getElementById("btn-aumentar-fonte");
const btnDiminuicao = document.getElementById("btn-diminuir-fonte");
const btnContraste = document.getElementById("btn-alto-contraste");
const btnFiltro = document.getElementById("btn-filtro-imagem");
const img = document.getElementById("imagem-banner");

const filtros = ["none", "grayscale(100%)", "contrast(1.25) saturate(1.2)"];
let indiceFiltro = 0;

const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

let tamanhoFonte = Number(localStorage.getItem("tamanhoFonte")) || 100;
let altoContraste = localStorage.getItem("altoContraste") === "true";

const formContato = document.getElementById("form-contato");
const mensagemForm = document.getElementById("mensagem-form");

const params = new URLSearchParams(window.location.search);
const planoUrl = params.get("plano");

if (altoContraste) {
    document.body.classList.add("alto-contraste");
    btnContraste?.setAttribute("aria-pressed", "true");
}

if (element) {
    element.textContent = new Date().getFullYear();
}

if (planoUrl) {
    const radioPlano = document.querySelector(
        `input[name="modalidade"][value="${planoUrl}"]`,
    );
    if (radioPlano) {
        radioPlano.checked = true;
    }
}

formContato?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (mensagemForm) {
        mensagemForm.textContent =
        "Solicitação enviada com sucesso! Nossa equipe retornará em breve.";
    }

    formContato.reset();
});

function aplicarTamanhoFonte() {
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
    localStorage.setItem("tamanhoFonte", tamanhoFonte);
}

aplicarTamanhoFonte();

btnAumento?.addEventListener("click", () => {
    if (tamanhoFonte < MAX_FONTE) {
        tamanhoFonte += PASSO_FONTE;
        aplicarTamanhoFonte();
    }
});

btnDiminuicao?.addEventListener("click", () => {
    if (tamanhoFonte > MIN_FONTE) {
        tamanhoFonte -= PASSO_FONTE;
        aplicarTamanhoFonte();
    }
});

btnContraste?.addEventListener("click", () => {
    const ativo = document.body.classList.toggle("alto-contraste");
    btnContraste.setAttribute("aria-pressed", String(ativo));
    localStorage.setItem("altoContraste", ativo);
});

btnFiltro?.addEventListener("click", () => {
    if (!img) return;
    indiceFiltro = (indiceFiltro + 1) % filtros.length;
    img.style.filter = filtros[indiceFiltro];
    btnFiltro.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});
