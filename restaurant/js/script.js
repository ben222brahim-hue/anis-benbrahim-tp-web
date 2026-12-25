// Menu hamburger
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
});

// Validation du formulaire de réservation
const dateInput = document.getElementById('date');
dateInput.min = new Date().toISOString().split('T')[0];
document.getElementById('resa-form').addEventListener('submit', e => {
  e.preventDefault();
  const nom = document.getElementById('nom').value.trim();
  const date = dateInput.value;
  const n = Number(document.getElementById('personnes').value);
  const status = document.getElementById('resa-status');
  if (!nom) status.textContent = 'Veuillez saisir votre nom.';
  else if (!date || date < dateInput.min) status.textContent = 'Choisissez une date valide (aujourd\'hui ou plus tard).';
  else if (!Number.isInteger(n) || n < 1 || n > 20) status.textContent = 'Le nombre de personnes doit être entre 1 et 20.';
  else status.textContent = 'Réservation enregistrée pour ' + nom + ' : ' + n + ' personne(s) le ' + date + '.';
});
