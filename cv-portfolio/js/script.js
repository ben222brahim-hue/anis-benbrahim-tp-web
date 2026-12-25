// Mode sombre / clair
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  themeBtn.textContent = dark ? 'Mode clair' : 'Mode sombre';
});

// Bouton retour en haut
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 300; });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Barres de compétences animées à l'apparition
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.level + '%';
      observer.unobserve(e.target);
    }
  });
});
document.querySelectorAll('.fill').forEach(el => observer.observe(el));

// Validation du formulaire de contact
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const nom = e.target.nom.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();
  const status = document.getElementById('form-status');
  if (!nom || !message) {
    status.textContent = 'Le nom et le message sont obligatoires.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Adresse e-mail invalide.';
  } else {
    status.textContent = 'Merci ' + nom + ', votre message est validé.';
    e.target.reset();
  }
});
