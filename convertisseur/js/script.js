// Facteurs vers l'unité de base (m, kg). La température est traitée à part.
const categories = {
  Longueur: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, pouce: 0.0254 },
  Masse: { kg: 1, g: 0.001, mg: 0.000001, tonne: 1000, livre: 0.45359237 },
  Température: { '°C': null, '°F': null, K: null }
};

const catSel = document.getElementById('category');
const fromSel = document.getElementById('from');
const toSel = document.getElementById('to');
const valueInput = document.getElementById('value');
const result = document.getElementById('result');

function fillUnits() {
  const units = Object.keys(categories[catSel.value]);
  [fromSel, toSel].forEach(sel => {
    sel.innerHTML = units.map(u => '<option>' + u + '</option>').join('');
  });
  toSel.selectedIndex = 1;
  convert();
}

function toCelsius(v, u) {
  if (u === '°F') return (v - 32) * 5 / 9;
  if (u === 'K') return v - 273.15;
  return v;
}

function fromCelsius(c, u) {
  if (u === '°F') return c * 9 / 5 + 32;
  if (u === 'K') return c + 273.15;
  return c;
}

function convert() {
  const raw = valueInput.value.trim().replace(',', '.');
  result.className = '';
  if (raw === '') { result.textContent = ''; return; }
  const v = Number(raw);
  if (Number.isNaN(v)) {
    result.className = 'error';
    result.textContent = 'Veuillez saisir un nombre valide.';
    return;
  }
  const cat = categories[catSel.value];
  const from = fromSel.value, to = toSel.value;
  const out = catSel.value === 'Température'
    ? fromCelsius(toCelsius(v, from), to)
    : v * cat[from] / cat[to];
  result.textContent = v + ' ' + from + ' = ' + parseFloat(out.toFixed(4)).toLocaleString('fr-FR') + ' ' + to;
}

catSel.innerHTML = Object.keys(categories).map(c => '<option>' + c + '</option>').join('');
catSel.addEventListener('change', fillUnits);
[fromSel, toSel].forEach(s => s.addEventListener('change', convert));
valueInput.addEventListener('input', convert);
document.getElementById('swap').addEventListener('click', () => {
  [fromSel.value, toSel.value] = [toSel.value, fromSel.value];
  convert();
});
fillUnits();
