const textoCompleto = "Eu te amo para toda eternidade ❤️\n\nVocê é a melhor parte dos meus dias.\nEssa pequena carta é só um pedacinho do que eu sinto por você, você é a mulher da minha vida e a pessoa dos meus sonhos. EU TE AMO para sempre 💖";

let i = 0;

function abrirCarta() {
    document.querySelector('.envelope').style.display = "none";
    const carta = document.getElementById('carta');
    carta.classList.add('ativa');

    escreverTexto();
}

function escreverTexto() {
    const texto = document.getElementById('texto');

    if (i < textoCompleto.length) {
        texto.innerHTML += textoCompleto.charAt(i);
        i++;
        setTimeout(escreverTexto, 50);
    } else {
        document.getElementById('botao').style.display = "block";
    }
}

/* BOTÃO SURPRESA */
function surpresa() {
    alert("Eu te amo mais do que palavras podem explicar, feliz 1 ano e 1 mês❤️");
}

/* CORAÇÕES */
const container = document.querySelector('.hearts');

function criarCoracao() {
    const heart = document.createElement('div');
    heart.classList.add('heart');

    heart.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 20 + 10;
    heart.style.width = size + "px";
    heart.style.height = size + "px";

    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}

setInterval(criarCoracao, 300);