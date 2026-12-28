const $ = s => document.querySelector(s);

// CONTADOR
const inicio = new Date(2026, 3, 12);

function contar() {
  const now = new Date();

  const mais = m => {
    const d = new Date(inicio);
    d.setMonth(d.getMonth() + m);
    return d;
  };

  let m = (now.getFullYear() - 2026) * 12 + now.getMonth() - 3;

  if (mais(m) > now) m--;

  let s = Math.floor((now - mais(m)) / 1000);

  const v = {
    years: Math.floor(m / 12),
    months: m % 12,
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60
  };

  for (const k in v) {
    const elemento = $('#' + k);
    if (elemento) elemento.textContent = v[k];
  }
}

contar();
setInterval(contar, 1000);


// CARTAS
const letras = $('#letters');

if (letras && Array.isArray(window.CARTAS)) {
  window.CARTAS.forEach(c => {
    const b = document.createElement('button');

    const fechada = () =>
      c.abre && new Date() < new Date(c.abre + 'T00:00');

    const data = c.abre
      ? c.abre.split('-').reverse().join('/')
      : '';

    b.className = 'env';
    b.innerHTML = `<i>${fechada() ? '🔒' : '♥'}</i><span></span>`;

    b.lastChild.textContent = fechada()
      ? `${c.titulo}: abre em ${data}`
      : c.titulo;

    b.onclick = () => {
      if (fechada()) {
        b.lastChild.textContent = `Ainda não, amor. Só em ${data} 💕`;
        return;
      }

      const titulo = $('#letter h3');
      const texto = $('#letter div');
      const dialogo = $('#letter');

      if (titulo) titulo.textContent = c.titulo;
      if (texto) texto.textContent = c.texto;

      if (dialogo && !dialogo.open) {
        dialogo.showModal();
      }
    };

    letras.append(b);
  });
}


// TEMA
const tema = dark => {
  document.body.classList.toggle('dark', dark);

  const botao = $('#theme');
  if (botao) botao.textContent = dark ? '☀️' : '🌙';
};

try {
  tema(localStorage.getItem('tema2') !== 'light');
} catch {
  tema(true);
}

const themeButton = $('#theme');

if (themeButton) {
  themeButton.onclick = () => {
    const d = !document.body.classList.contains('dark');
    tema(d);

    try {
      localStorage.setItem('tema2', d ? 'dark' : 'light');
    } catch {}
  };
}


// PLAYER DE MÚSICA
const nomes = [
  'Sol e Lua',
  'Botas Verde de Neon',
  'Gato Cerveja'
];

const audio = new Audio();
let atual = 0;

const botoes = [...document.querySelectorAll('.song')];

function carregar(i, tocar) {
  atual = i;
  audio.src = `musicas/musica${i + 1}.mp3`;

  const nome = $('#song-name');
  if (nome) nome.textContent = nomes[i];

  botoes.forEach((b, n) => {
    b.classList.toggle('active', n === i);
  });

  if (tocar) {
    audio.play().catch(() => {});
  }
}

botoes.forEach((b, i) => {
  b.onclick = () => carregar(i, true);
});

const playButton = $('#play');

if (playButton) {
  playButton.onclick = () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };
}

audio.onplay = () => {
  if (playButton) playButton.textContent = '❚❚';
};

audio.onpause = () => {
  if (playButton) playButton.textContent = '▶';
};

audio.onended = () => {
  carregar((atual + 1) % 3, true);
};

audio.ontimeupdate = () => {
  const progress = $('#progress');

  if (progress) {
    progress.value = audio.duration
      ? audio.currentTime / audio.duration * 100
      : 0;
  }
};

const progress = $('#progress');

if (progress) {
  progress.oninput = e => {
    if (audio.duration) {
      audio.currentTime = e.target.value / 100 * audio.duration;
    }
  };
}

const moreButton = $('#more');

if (moreButton) {
  moreButton.onclick = () => {
    const panel = $('#panel');

    if (!panel) return;

    panel.hidden = !panel.hidden;
    moreButton.setAttribute('aria-expanded', !panel.hidden);
  };
}

carregar(0);


// CORAÇÕES FLUTUANTES
setInterval(() => {
  if (document.hidden) return;

  const container = $('.hearts');
  if (!container) return;

  const h = document.createElement('span');

  h.textContent = '♥';
  h.style.left = Math.random() * 100 + '%';

  container.append(h);

  setTimeout(() => h.remove(), 12000);
}, 1800);
