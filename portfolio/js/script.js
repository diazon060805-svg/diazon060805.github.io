/* Shared script for all pages. */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = $('.nav-toggle'), links = $('.nav-links');
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', links.classList.toggle('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  // Scroll reveal + skill bars
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('.bar i', e.target).forEach(b => b.style.width = b.dataset.level + '%');
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));

  // Back to top
  const top = $('#back-to-top');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 500), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Project filtering
  const chips = $$('.chip'), cards = $$('#project-grid .project');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.toggle('active', x === c));
    let n = 0;
    cards.forEach(card => { const show = c.dataset.filter === 'All Projects' || card.dataset.category === c.dataset.filter; card.hidden = !show; n += show; });
    $('#empty').hidden = n > 0;
  }));

  // Project modal. EDIT the text below for each project (keys match data-project in projects.html).
  const P = {
    shop: ['Online Shop Page', 'Example overview: a product page designed so buyers find price, photos and delivery info fast.', 'Make buying clear and quick.', 'Designer and developer.', 'HTML, CSS, JavaScript', 'Example: long descriptions hid the buy button; I moved it above the fold.', 'A responsive product page.'],
    game: ['Browser Game', 'Example overview: a small arcade game that runs in any browser.', 'Fun in under a minute of play.', 'Solo developer.', 'HTML5 Canvas, JavaScript', 'Example: unfair difficulty spikes; I tuned enemy waves after testing.', 'A playable single-file game.'],
    support: ['Support Reply Kit', 'Example overview: ready-to-edit replies for common customer questions.', 'Cut reply time and keep a kind tone.', 'Writer.', 'Google Docs, Sheets', 'Example: replies sounded robotic; I rewrote them in plain language.', 'A set of reply templates.'],
    brand: ['Brand Poster Set', 'Example overview: matching posters for a small school event.', 'Consistent, readable promotion.', 'Designer.', 'Your design tool here', 'Example: low contrast text; I increased size and contrast.', 'Three print-ready posters.']
  };
  const modal = $('#modal');
  if (modal) {
    const close = () => { modal.hidden = true; document.body.style.overflow = ''; };
    $$('.open-modal').forEach(btn => btn.addEventListener('click', () => {
      const [t, o, ob, r, tl, ch, out] = P[btn.dataset.project], n = btn.dataset.img;
      $('#m-title').textContent = t + ' (example)'; $('#m-over').textContent = o; $('#m-obj').textContent = ob;
      $('#m-role').textContent = r; $('#m-tools').textContent = tl; $('#m-chal').textContent = ch; $('#m-out').textContent = out;
      $('#m-gallery').innerHTML = [1, 2].map(i => `<div class="ph" data-label="Screenshot ${i}"><img src="images/project-${n}-${i}.jpg" alt="${t} screenshot ${i}" onerror="this.remove()"></div>`).join('');
      modal.hidden = false; document.body.style.overflow = 'hidden'; $('.modal-close').focus();
    }));
    $('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });
  }

  // Contact form validation (does NOT send anything until you connect a service; see README.txt)
  const form = $('#contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const rules = { name: v => v.trim() ? '' : 'Enter your name.', email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email address.',
      subject: v => v.trim() ? '' : 'Enter a subject.', message: v => v.trim().length >= 10 ? '' : 'Write at least 10 characters.' };
    let ok = true;
    for (const k in rules) {
      const f = form.elements[k], msg = rules[k](f.value);
      $(`.err[data-for=${k}]`).textContent = msg; f.setAttribute('aria-invalid', !!msg); if (msg) ok = false;
    }
    const s = $('#form-status');
    s.textContent = ok ? 'Form is valid, but sending is not connected yet. See README.txt, section 7.' : 'Fix the highlighted fields and try again.';
  });
});
