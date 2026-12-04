// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('nav ul');
if (btn) btn.addEventListener('click', () => menu.classList.toggle('open'));

// Fallback for missing images (shows a neutral placeholder)
// const ph = "data:image/svg+xml;utf8," + encodeURIComponent(
//  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#e5e7eb'/><text x='50%' y='50%' fill='#9ca3af' font-family='Arial' font-size='28' text-anchor='middle'>Add HD image here</text></svg>");
// document.querySelectorAll('img').forEach(img => {
//   img.addEventListener('error', () => { img.src = ph; }, { once: true });
// });
// Fallback for missing images
const ph = "data:image/svg+xml;utf8," + encodeURIComponent(
 "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#e5e7eb'/><text x='50%' y='50%' fill='#9ca3af' font-family='Arial' font-size='28' text-anchor='middle'>Add HD image here</text></svg>");
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    const cert = img.closest('.cert');
    if (cert) { cert.classList.add('no-logo'); return; }
    img.src = ph;
  }, { once: true });
});

// Product filters
document.querySelectorAll('.filters button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach(c => {
      c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
    });
  });
});

// Counter animation
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.ceil(target / 60);
  const t = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(t); }
    el.textContent = n + (el.dataset.suffix || '');
  }, 25);
});

// Contact form (static demo: opens the visitor's email app)
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const body = `Name: ${d.get('name')}%0APhone: ${d.get('phone')}%0AService: ${d.get('service')}%0A%0A${encodeURIComponent(d.get('message'))}`;
  window.location.href = `mailto:info@geetupenergy.com?subject=${encodeURIComponent('Enquiry: ' + d.get('service'))}&body=${body}`;
  document.getElementById('notice').style.display = 'block';
});