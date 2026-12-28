// MOTIVOS
const MOTIVOS = [
  'Porque o seu sorriso muda o meu dia.',
  'Porque até não fazer nada é bom quando é com você.',
  'Porque o seu abraço é o meu lugar favorito.',
  'Porque você faz um dia comum virar lembrança.',
  'Porque eu quero te contar tudo primeiro.',
  'Porque olhando para o futuro, eu procuro você nele.',
  'Porque é você. E isso já explica tudo.',
  'Porque você é a primeira pessoa que eu penso quando acordo.',
  'Porque com você eu me sinto muito melhor e confortável.',
  'Porque seu olhar e sorriso são tão lindos.'
];

let motivo = 0;

const reasonButton = document.querySelector('#reason-btn');
const reasonText = document.querySelector('.reason');

if (reasonButton && reasonText) {
  reasonButton.addEventListener('click', () => {
    reasonText.textContent = MOTIVOS[motivo % MOTIVOS.length];

    motivo++;

    reasonButton.textContent =
      motivo >= MOTIVOS.length ? 'Quero lembrar de mais um ❤️' : 'Tem mais';
  });
}


// CONTAGEM PARA O PRÓXIMO DIA 12
(() => {
  const elemento = document.querySelector('#next-date');

  if (!elemento) return;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const prox = new Date(
    hoje.getFullYear(),
    hoje.getMonth() + (hoje.getDate() > 12 ? 1 : 0),
    12
  );

  const meses =
    (prox.getFullYear() - 2026) * 12 + prox.getMonth() - 3;

  const dias = Math.round((prox - hoje) / 86400000);

  elemento.textContent = dias
    ? `${dias === 1 ? 'Falta 1 dia' : `Faltam ${dias} dias`} para completarmos ${meses} meses desde que nos conhecemos.`
    : `Hoje fazemos ${meses} meses desde que nos conhecemos 🎉`;
})();


// TELA INICIAL E ABERTURA COM MÚSICA
const intro = document.querySelector('#intro');
const enterButton = document.querySelector('#enter');

if (intro && !intro.open) {
  intro.showModal();
}

if (enterButton) {
  enterButton.addEventListener('click', () => {
    if (intro && intro.open) {
      intro.close();
    }

    // Remove qualquer âncora que leve diretamente às cartas.
    history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    );

    // Volta ao início do site.
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });

    // Inicia a música.
    const playButton = document.querySelector('#play');

    if (playButton) {
      playButton.click();
    }
  });
}
