const WIN_SCORE = 5;
const beats = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };
const emoji = { pierre: '✊', feuille: '✋', ciseaux: '✌️' };
const buttons = document.querySelectorAll('.choices button');
const message = document.getElementById('message');
const history = document.getElementById('history');
let player = 0, computer = 0;

function play(choice) {
  const names = Object.keys(beats);
  const cpu = names[Math.floor(Math.random() * names.length)];
  let text;
  if (choice === cpu) {
    text = 'Égalité';
  } else if (beats[choice] === cpu) {
    player++;
    text = 'Gagné';
  } else {
    computer++;
    text = 'Perdu';
  }
  document.getElementById('score-player').textContent = player;
  document.getElementById('score-computer').textContent = computer;
  message.textContent = emoji[choice] + ' contre ' + emoji[cpu] + ' : ' + text + ' !';
  const li = document.createElement('li');
  li.textContent = choice + ' vs ' + cpu + ' → ' + text;
  history.prepend(li);
  if (player === WIN_SCORE || computer === WIN_SCORE) {
    message.textContent = (player === WIN_SCORE ? 'Vous avez gagné la partie !' : 'L\'ordinateur gagne la partie.');
    buttons.forEach(b => { b.disabled = true; });
  }
}

buttons.forEach(b => b.addEventListener('click', () => play(b.dataset.choice)));

document.getElementById('reset').addEventListener('click', () => {
  player = computer = 0;
  document.getElementById('score-player').textContent = 0;
  document.getElementById('score-computer').textContent = 0;
  message.textContent = 'Faites votre choix.';
  history.innerHTML = '';
  buttons.forEach(b => { b.disabled = false; });
});
