// Edite os motivos como quiser, um por linha.
const MOTIVOS = [
  'Porque o seu sorriso muda o meu dia.',
  'Porque até não fazer nada é bom quando é com você.',
  'Porque o seu abraço é o meu lugar favorito.',
  'Porque você faz um dia comum virar lembrança.',
  'Porque eu quero te contar tudo primeiro.',
  'Porque olhando para o futuro, eu procuro você nele.',
  'Porque é você. E isso já explica tudo.',
  'Porque você é a primeira pessoa que eu penso quando acordo.',
  'Porque com você eu me sinto muito melhor e confortavel.',
  'Porque seu olhar e sorriso são tão lindos.'
];

let motivo = 0;

document.querySelector('#reason-btn').onclick = e => {
  document.querySelector('.reason').textContent =
    MOTIVOS[motivo++ % MOTIVOS.length];

  e.target.textContent = 'Tem mais';
};

// Contagem para o próximo dia 12
(() => {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const prox = new Date(
    hoje.getFullYear(),
    hoje.getMonth() + (hoje.getDate() > 12 ? 1 : 0),
    12
  );

  const meses = (prox.getFullYear() - 2026) * 12 + prox.getMonth() - 3;
  const dias = Math.round((prox - hoje) / 86400000);

  document.querySelector('#next-date').textContent = dias
    ? `${dias === 1 ? 'Falta 1 dia' : `Faltam ${dias} dias`} para completarmos ${meses} meses desde que nos conhecemos.`
    : `Hoje fazemos ${meses} meses desde que nos conhecemos 🎉`;
})();

// Tela inicial e abertura com música
const intro = document.querySelector('#intro');

intro.showModal();

document.querySelector('#enter').onclick = () => {
  intro.close();

  // Remove qualquer âncora que leve diretamente às cartas.
  history.replaceState(null, '', window.location.pathname + window.location.search);

  // Volta ao início do site.
  window.scrollTo({
    top: 0,
    behavior: 'instant'
  });

  // Inicia a música.
  document.querySelector('#play').click();
};
