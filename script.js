// 1. Seleciona o botão de Like e adiciona o evento de escuta
const botaoLike = document.querySelector(".btn-like");
botaoLike.addEventListener("click", curtirPost);

// Função que roda ao clicar no Like
function curtirPost() {
    let texto = botaoLike.querySelector("span");
    texto.textContent++; // Soma +1 direto no número que está no span
    console.log("Alguém curtiu o post! ❤️");
}

// 2. Seleciona o botão de Dislike e adiciona o evento de escuta
const botaoDislike = document.querySelector(".btn-dislike");
botaoDislike.addEventListener("click", descurtirPost);

// Função que roda ao clicar no Dislike
function descurtirPost() {
    let texto = botaoDislike.querySelector("span");
    texto.textContent++; // Soma +1 direto no número que está no span
    console.log("Alguém não curtiu o post. 👎");
}