const $ = s => document.querySelector(s);
const inicio = new Date(2026, 3, 12);
function contar() {
  const now = new Date();
  const mais = m => { const d = new Date(inicio); d.setMonth(d.getMonth() + m); return d; };
  let m = (now.getFullYear() - 2026) * 12 + now.getMonth() - 3;
  if (mais(m) > now) m--;
  let s = Math.floor((now - mais(m)) / 1000);
  const v = {years: Math.floor(m / 12), months: m % 12, days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60};
  for (const k in v) $('#' + k).textContent = v[k];
}
contar(); setInterval(contar, 1000);

window.CARTAS.forEach(c => {
  const b = document.createElement('button');
  const fechada = () => c.abre && new Date() < new Date(c.abre + 'T00:00');
  const data = c.abre && c.abre.split('-').reverse().join('/');
  b.className = 'env';
  b.innerHTML = `<i>${fechada() ? '🔒' : '♥'}</i><span></span>`;
  b.lastChild.textContent = fechada() ? `${c.titulo}: abre em ${data}` : c.titulo;
  b.onclick = () => {
    if (fechada()) { b.lastChild.textContent = `Ainda não, amor. Só em ${data} 💕`; return; }
    $('#letter h3').textContent = c.titulo;
    $('#letter div').textContent = c.texto;
    $('#letter').showModal();
  };
  $('#letters').append(b);
});

const tema = dark => { document.body.classList.toggle('dark', dark); $('#theme').textContent = dark ? '☀️' : '🌙'; };
try { tema(localStorage.getItem('tema2') !== 'light'); } catch { tema(true); }
$('#theme').onclick = () => {
  const d = !document.body.classList.contains('dark'); tema(d);
  try { localStorage.setItem('tema2', d ? 'dark' : 'light'); } catch {}
};

const nomes = ['Sol e Lua', 'Botas Verde de Neon', 'Gato Cerveja'];
const audio = new Audio(); let atual = 0;
const botoes = [...document.querySelectorAll('.song')];
function carregar(i, tocar) {
  atual = i; audio.src = `musicas/musica${i + 1}.mp3`; $('#song-name').textContent = nomes[i];
  botoes.forEach((b, n) => b.classList.toggle('active', n === i));
  if (tocar) audio.play().catch(() => {});
}
botoes.forEach((b, i) => b.onclick = () => carregar(i, true));
$('#play').onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
audio.onplay = () => $('#play').textContent = '❚❚';
audio.onpause = () => $('#play').textContent = '▶';
audio.onended = () => carregar((atual + 1) % 3, true);
audio.ontimeupdate = () => $('#progress').value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
$('#progress').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
$('#more').onclick = () => { $('#panel').hidden = !$('#panel').hidden; $('#more').setAttribute('aria-expanded', !$('#panel').hidden); };
carregar(0);

setInterval(() => {
  if (document.hidden) return;
  const h = document.createElement('span'); h.textContent = '♥'; h.style.left = Math.random() * 100 + '%';
  $('.hearts').append(h); setTimeout(() => h.remove(), 12000);
}, 1800);
