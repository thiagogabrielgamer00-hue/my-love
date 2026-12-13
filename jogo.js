(() => {
  const field = document.querySelector('#field'), score = document.querySelector('#score'), start = document.querySelector('#start');
  let pontos, tempo, relogio, chuva;
  const mostrar = () => score.textContent = `${tempo} s, ${pontos} pontos`;
  function cair() {
    const h = document.createElement('button'), ouro = Math.random() < .15;
    h.className = 'drop' + (ouro ? ' gold' : ''); h.textContent = '♥';
    h.setAttribute('aria-label', 'Pegar coração');
    h.style.left = Math.random() * 85 + '%';
    h.style.animationDuration = (ouro ? 2 : 2.4 + Math.random() * 1.4) + 's';
    h.onpointerdown = h.onclick = () => { if (!h.isConnected) return; pontos += ouro ? 3 : 1; h.remove(); mostrar(); };
    h.onanimationend = () => h.remove();
    field.append(h);
  }
  function fim() {
    clearInterval(relogio); clearInterval(chuva);
    field.querySelectorAll('.drop').forEach(h => h.remove());
    score.textContent = pontos >= 20
      ? `${pontos} pontos! Segredo: meu coração você já tinha pegado faz tempo ❤️`
      : `${pontos} pontos. Quase, amor! Tenta de novo.`;
    start.textContent = 'Jogar de novo'; start.hidden = false;
  }
  start.onclick = () => {
    pontos = 0; tempo = 30; start.hidden = true; mostrar(); cair();
    chuva = setInterval(cair, 550);
    relogio = setInterval(() => { tempo--; tempo ? mostrar() : fim(); }, 1000);
  };

  // Passar as fotos ampliadas
  const img = document.querySelector('#modal-image');
  const passar = d => {
    const fotos = [...document.querySelectorAll('#album-grid img')];
    const i = fotos.findIndex(f => f.src === img.src);
    if (i >= 0) img.src = fotos[(i + d + fotos.length) % fotos.length].src;
  };
  document.querySelector('#back').onclick = () => passar(-1);
  document.querySelector('#fwd').onclick = () => passar(1);
})();
