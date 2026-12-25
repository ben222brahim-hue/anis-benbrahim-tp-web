const KEY = 'tp-web-todo';
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const error = document.getElementById('error');
let tasks = JSON.parse(localStorage.getItem(KEY)) || [];
let filter = 'all';

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

function render() {
  list.innerHTML = '';
  tasks
    .filter(t => filter === 'all' || (filter === 'done') === t.done)
    .forEach(t => {
      const li = document.createElement('li');
      li.className = t.done ? 'done' : '';
      li.innerHTML = '<input type="checkbox" aria-label="Terminée"><span></span>' +
        '<button type="button" class="edit">Modifier</button><button type="button" class="del">Supprimer</button>';
      li.querySelector('span').textContent = t.text;
      li.querySelector('input').checked = t.done;
      li.querySelector('input').addEventListener('change', () => { t.done = !t.done; save(); render(); });
      li.querySelector('.del').addEventListener('click', () => { tasks = tasks.filter(x => x !== t); save(); render(); });
      li.querySelector('.edit').addEventListener('click', () => {
        const text = prompt('Modifier la tâche :', t.text);
        if (text && text.trim()) { t.text = text.trim(); save(); render(); }
      });
      list.appendChild(li);
    });
  const left = tasks.filter(t => !t.done).length;
  count.textContent = left + ' tâche(s) restante(s)';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) { error.textContent = 'Écrivez une tâche avant d\'ajouter.'; return; }
  error.textContent = '';
  tasks.push({ text, done: false });
  input.value = '';
  save();
  render();
});

document.querySelector('.filters').addEventListener('click', e => {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('active', b === e.target));
  render();
});

render();
