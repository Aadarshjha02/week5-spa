const app = document.querySelector('#app');

// Data
const trips = [
  { id: 'forest', name: 'Forest walk', info: 'Easy, 4 km. Shaded paths and birds.' },
  { id: 'fort', name: 'Fort climb', info: 'Medium, 7 km. Old walls and wide views.' },
  { id: 'waterfall', name: 'Waterfall trail', info: 'Easy, 5 km. Best after the rains.' }
];

// State: saved trips survive a reload when storage is available
let saved = [];
try {
  const stored = JSON.parse(localStorage.getItem('saved'));
  if (Array.isArray(stored)) saved = stored;
} catch (error) {
  console.warn('Could not read saved trips', error);
}

// Views
const card = (trip) => `
  <article>
    <h2>${trip.name}</h2>
    <p>${trip.info}</p>
    <button type="button" data-id="${trip.id}" aria-pressed="${saved.includes(trip.id)}">
      ${saved.includes(trip.id) ? 'Saved' : 'Save trip'}
    </button>
  </article>`;

const routes = {
  '/': () => `<img src="assets/hills.svg" alt="Green hills under a blue sky">
    <h1>Weekend walks in the hills</h1><p>Small group treks for beginners.</p>`,
  '/trips': () => `<h1>Trips</h1><p>Saved: ${saved.length}</p>
    <div class="grid">${trips.map(card).join('')}</div>`,
  '/about': () => `<h1>About us</h1><p>We plan safe, friendly walks with a guide.</p>`,
  '/contact': () => `<h1>Contact</h1>
    <form><label for="name">Your name</label><input id="name" required>
    <button>Send</button><p role="status"></p></form>`
};

// Router
function render() {
  const path = location.hash.slice(1) || '/';
  const known = Object.hasOwn(routes, path);
  app.innerHTML = known ? routes[path]() : `<h1>Page not found</h1><p><a href="#/">Go home</a></p>`;
  document.title = `Hill Trails | ${known ? (path.slice(1) || 'home') : 'not found'}`;

  document.querySelectorAll('nav a').forEach((link) => {
    if (link.getAttribute('href') === `#${path}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // Restart the transition
  app.classList.remove('fade');
  void app.offsetWidth;
  app.classList.add('fade');
}

// Events are placed on the container because its content changes
app.addEventListener('click', (event) => {
  const id = event.target.dataset.id;
  if (!id) return;
  saved = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
  try {
    localStorage.setItem('saved', JSON.stringify(saved));
  } catch (error) {
    console.warn('Could not save', error);
  }
  render();
  app.querySelector(`[data-id="${id}"]`).focus();
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = app.querySelector('#name').value.trim();
  app.querySelector('[role="status"]').textContent =
    name ? `Thanks ${name}. This is a demo, so nothing was sent.` : 'Please enter your name.';
});

window.addEventListener('hashchange', () => {
  render();
  app.focus();
});
render();
