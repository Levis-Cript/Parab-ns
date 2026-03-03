const botao = document.getElementById('surpresaBtn');
const mensagem = document.getElementById('mensagem');

botao.addEventListener('click', () => {
  mensagem.style.display = 'block';
});

function criarCoracao() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤';
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.fontSize = Math.random() * 20 + 10 + 'px';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(criarCoracao, 300);