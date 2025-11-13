document.getElementById("botao1").addEventListener("click", () => {

  alert("VOCÊ CLICOU! SEU DESTINO ESTÁ SELADO ");

  document.body.style.transform = "rotate(5deg)";

});

document.getElementById("botao2").addEventListener("click", () => {

  alert("Promoção: leve 1 barata e ganhe outra de brinde!");

  document.body.style.background = "radial-gradient(circle, black, red, purple)";

});

document.getElementById("pedido-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Erro! O pedido não pôde ser concluído. Tente novamente em 5 horas...");
  // cria mais anúncios falsos
  const spam = document.createElement("marquee");
  spam.textContent = "🎁 VOCÊ GANHOU UM IPHONE INVISÍVEL!";
  spam.style.color = ["red", "lime", "cyan", "magenta"][Math.floor(Math.random()*4)];
  document.getElementById("anuncios").appendChild(spam);
});

setInterval(() => {
  const div = document.createElement("div");
  div.textContent = "💣 ANÚNCIO SURPRESA!";
  div.style.position = "absolute";
  div.style.top = Math.random() * window.innerHeight + "px";
  div.style.left = Math.random() * window.innerWidth + "px";
  div.style.color = "rgb(" + 
    Math.floor(Math.random()*255) + "," +
    Math.floor(Math.random()*255) + "," +
    Math.floor(Math.random()*255) + ")";
  document.body.appendChild(div);
}, 2000);

 