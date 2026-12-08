
let cartasAbertas = 0;
let roletaGirando = false;
let sorteioRealizado = false;

const premios = [
    "Surpresa 1: Usável 2 vezes ao dia",
    "Surpresa 2: Usável 5 vezes ao dia",
    "Surpresa 3: Usável 6 vezes ao dia",
    "Surpresa 4: Usável 3 vezes ao dia",
    "Surpresa 5: Usável 4 vezes ao dia",
    "Surpresa 6: Usável 1 vezes ao dia"
];

function abrirCarta(carta) {
    if (carta.classList.contains("aberta")) return;

    carta.classList.add("aberta");
    cartasAbertas++;

    document.getElementById("conteudo").innerText =
        "Você já abriu " + cartasAbertas + " cartas!";

    if (cartasAbertas >= 2) {
        document.getElementById("opcaoExtra").hidden = false;
    }
}

function soltarConfetes() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = document.getElementById("confetes");
    const cores = ["#580000", "#867554", "#fffdf4", "#c06b76", "#d9b44a"];

    for (let i = 0; i < 300; i++) {
        const confete = document.createElement("span");
        confete.className = "confete";
        confete.style.left = Math.random() * 100 + "%";
        confete.style.backgroundColor = cores[
            Math.floor(Math.random() * cores.length)
        ];
        confete.style.animationDuration = 3 + Math.random() * 2 + "s";
        confete.style.animationDelay = Math.random() * 0.5 + "s";
        confete.style.setProperty(
            "--deslocamento-confete",
            Math.random() * 200 - 100 + "px"
        );
        confete.addEventListener("animationend", () => confete.remove(), {
            once: true
        });
        container.appendChild(confete);
    }
}

window.addEventListener("DOMContentLoaded", function() {
    const itens = document.querySelector(".itens");
    const cartas = Array.from(itens.querySelectorAll(".carta"));

    for (let i = cartas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }

    cartas.forEach(carta => {
        itens.appendChild(carta);
    });
});

function mostrarRoleta() {
    document.getElementById("roletaArea").hidden = false;

    document.getElementById("roletaArea").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function girarRoleta() {
    if (roletaGirando || sorteioRealizado) return;

    roletaGirando = true;

    const roleta = document.getElementById("roleta");
    const resultado = document.getElementById("resultadoRoleta");
    const botao = document.getElementById("girar");

    botao.disabled = true;

    resultado.innerText = "Sorteando sua surpresa...";

    const sorteado = Math.floor(Math.random() * premios.length);
    const angulo = 360 - (sorteado * 60 + 30);
    const voltas = 360 * 6;

    roleta.style.transition = "none";
    roleta.style.transform = "rotate(0deg)";

    roleta.offsetHeight;

    roleta.style.transition =
        "transform 5s cubic-bezier(.15,.7,.15,1)";

    roleta.style.transform =
        "rotate(" + (voltas + angulo) + "deg)";

    setTimeout(() => {
        resultado.innerText = "Parabéns! " + premios[sorteado];
        soltarConfetes();

        botao.disabled = true;

        roletaGirando = false;
        sorteioRealizado = true;
    }, 5100);
}
