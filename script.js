// ===== Comptador de dies =====
function calcularDies() {
    const inici = new Date("2023-12-21");
    const avui = new Date();
    const diferencia = avui - inici;
    const dies = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    document.getElementById("contador").innerText =
        "Portem " + dies + " dies junts 💞";
}
calcularDies();

// ===== Cors flotants =====
function crearCor() {
    const cor = document.createElement("div");
    cor.innerHTML = "❤️";
    cor.style.position = "fixed";
    cor.style.left = Math.random() * 100 + "vw";
    cor.style.fontSize = Math.random() * 20 + 15 + "px";
    cor.style.animation = "pujar 5s linear forwards";
    document.querySelector(".cors-container").appendChild(cor);
    setTimeout(() => cor.remove(), 5000);
}
setInterval(crearCor, 400);

// ===== Pètals =====
function crearPetal() {
    const petal = document.createElement("div");
    petal.innerHTML = "🌹";
    petal.style.position = "fixed";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = "20px";
    petal.style.animation = "caure 6s linear forwards";
    document.querySelector(".petals-container").appendChild(petal);
    setTimeout(() => petal.remove(), 6000);
}
setInterval(crearPetal, 800);

const style = document.createElement('style');
style.innerHTML = `
@keyframes pujar {
    from { transform: translateY(100vh); opacity: 1; }
    to { transform: translateY(-10vh); opacity: 0; }
}
@keyframes caure {
    from { transform: translateY(-10vh); opacity: 1; }
    to { transform: translateY(100vh); opacity: 0; }
}`;
document.head.appendChild(style);

// ===== Música =====
function toggleMusic() {
    const musica = document.getElementById("musica");
    if (musica.paused) musica.play();
    else musica.pause();
}

// ===== Carta =====
function obrirCarta() {
    const msg = document.querySelector(".missatge-carta");
    msg.style.display = "block";
}

// ===== Missatge secret =====
function mostrarSecret() {
    document.getElementById("secret").style.display = "block";
}

// ===== Mini joc =====
function iniciarJoc() {
    const resposta = confirm("Vols passar tots els Sant Valentins amb mi? 💍");
    if (resposta) {
        alert("Resposta correcta 😌💖");
    } else {
        alert("Resposta incorrecta… torna-ho a intentar 😏");
        iniciarJoc();
    }
}

// ===== Sorpresa =====
function sorpresa() {
    iniciarJoc();
}
