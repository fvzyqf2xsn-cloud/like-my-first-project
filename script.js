// Happy Harry's — interactivity

// ---- Year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Mobile menu ----
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// ---- Theme toggle ----
const themeBtn = document.querySelector('.theme-btn');
const themeIcon = themeBtn.querySelector('.theme-icon');
const stored = localStorage.getItem('hh-theme');
if (stored) {
  document.documentElement.setAttribute('data-theme', stored);
  themeIcon.textContent = stored === 'dark' ? '☀️' : '🌙';
}
themeBtn.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('hh-theme', next);
});

// ---- Hero dog click ----
const heroDog = document.getElementById('heroDog');
const dogFaces = ['🐕', '🐶', '🐩', '🦮', '🐕‍🦺', '🐾'];
let dogIdx = 0;
heroDog.addEventListener('click', () => {
  heroDog.classList.remove('spin');
  void heroDog.offsetWidth;
  heroDog.classList.add('spin');
  dogIdx = (dogIdx + 1) % dogFaces.length;
  heroDog.textContent = dogFaces[dogIdx];
});

// ---- Services data ----
const services = [
  { icon: '🛁', name: 'Bath & Tidy', price: 'from £25', blurb: 'A warm bath, blow-dry, brush-out and trim around eyes, paws & sanitary area.', includes: ['Warm hydro bath', 'Conditioner & blow-dry', 'Brush-out', 'Tidy trim around eyes & feet'] },
  { icon: '✂️', name: 'Full Groom', price: 'from £45', blurb: 'The works: bath, hand-finished cut to breed standard or your preferred style.', includes: ['Bath, dry & brush-out', 'Breed-standard or custom cut', 'Nail trim', 'Ear clean & cologne'] },
  { icon: '🐾', name: 'Puppy First Groom', price: 'from £30', blurb: 'A super-gentle introduction to the salon. Lots of treats and short, kind sessions.', includes: ['Mini bath & dry', 'Brush practice', 'Light face/feet/sanitary trim', 'Confidence-building'] },
  { icon: '🌿', name: 'Senior Gentle Groom', price: 'from £40', blurb: 'Slow-paced grooming for older dogs, with breaks, padded mats and warm towels.', includes: ['Padded low table', 'Frequent breaks', 'Soft-tooth blade', 'Joint-friendly handling'] },
  { icon: '💨', name: 'De-Shed Treatment', price: 'from £50', blurb: 'Deep brush + shed-control bath. Up to 90% less hair on your sofa.', includes: ['De-shed shampoo', 'High-velocity dry', 'Undercoat rake', 'Finishing brush'] },
  { icon: '✨', name: 'Spa Day Pamper', price: 'from £65', blurb: 'The full experience: blueberry facial, paw balm, cologne, and a bandana.', includes: ['Blueberry facial', 'Paw balm massage', 'Cologne & bow/bandana', 'Photo for the wall of floof'] },
  { icon: '💅', name: 'Nail Trim & File', price: '£15', blurb: 'Quick stop-in service. We file too, so no scratchy floors.', includes: ['Nail clip', 'Smooth file finish', 'Treats throughout', 'No appointment needed weekdays'] },
  { icon: '🦷', name: 'Teeth Brushing', price: '£10', blurb: 'Dog-safe enzymatic toothpaste — fresh breath and healthier gums.', includes: ['Soft-bristle brush', 'Poultry-flavoured paste', 'Plaque check', 'At-home routine tips'] },
  { icon: '👂', name: 'Ear Pluck & Clean', price: '£12', blurb: 'Especially helpful for poodles, doodles and spaniels.', includes: ['Gentle pluck (where needed)', 'Ear flush', 'Drying', 'Inflammation check'] },
  { icon: '🚐', name: 'Mobile Grooming', price: '+£20', blurb: 'Fully-equipped van comes to your driveway. Stress-free for reactive dogs.', includes: ['Doorstep service', 'Hot water + low-noise dryer', 'Same products as the studio', '10-mile radius'] },
  { icon: '🐛', name: 'Flea & Tick Spa', price: '£15', blurb: 'Vet-approved shampoo treatment plus a thorough comb-through.', includes: ['Medicated shampoo', 'Flea-comb pass', 'Bedding tips', 'Booking with vet if needed'] },
  { icon: '🎀', name: 'Cute Add-ons', price: 'from £3', blurb: 'Bows, bandanas, nail polish (dog-safe!) and birthday glitter for special days.', includes: ['Bow / bandana', 'Pet-safe nail colour', 'Cologne', 'Birthday treat & photo'] },
];

const grid = document.getElementById('servicesGrid');
services.forEach(s => {
  const card = document.createElement('button');
  card.className = 'service';
  card.type = 'button';
  card.innerHTML = `
    <span class="icon">${s.icon}</span>
    <h3>${s.name}</h3>
    <p class="price">${s.price}</p>
    <p>${s.blurb}</p>
    <ul class="service-includes">${s.includes.map(i => `<li>${i}</li>`).join('')}</ul>
  `;
  card.addEventListener('click', () => card.classList.toggle('is-open'));
  grid.appendChild(card);
});

// ---- Estimator ----
const est = {
  size: { value: 's', mult: 1.15, label: 'Small' },
  coat: { value: 'short', add: 0, label: 'short coat' },
  service: { value: 'full', base: 45, label: 'full groom' },
  addons: 0,
};

const includesByService = {
  bath: ['Warm bath', 'Blow-dry', 'Brush-out', 'Tidy trim'],
  full: ['Bath & dry', 'Full breed cut', 'Nails', 'Ear clean'],
  puppy: ['Mini bath', 'Brush practice', 'Light face & feet', 'Treats!'],
  senior: ['Padded low table', 'Frequent breaks', 'Gentle blades'],
  deshed: ['De-shed shampoo', 'HV dryer', 'Undercoat rake'],
  spa: ['Blueberry facial', 'Paw balm', 'Cologne & bandana', 'Wall-of-floof photo'],
};

document.querySelectorAll('.chips').forEach(group => {
  const key = group.dataset.group;
  group.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    group.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    if (key === 'size') {
      est.size = { value: chip.dataset.value, mult: parseFloat(chip.dataset.mult), label: chip.textContent.split('·')[0].trim() };
    } else if (key === 'coat') {
      est.coat = { value: chip.dataset.value, add: parseFloat(chip.dataset.add), label: chip.textContent.toLowerCase() + ' coat' };
    } else if (key === 'service') {
      est.service = { value: chip.dataset.value, base: parseFloat(chip.dataset.base), label: chip.textContent.toLowerCase() };
    }
    updateEstimate();
  });
});

document.querySelectorAll('.addons input').forEach(i => {
  i.addEventListener('change', () => {
    est.addons = [...document.querySelectorAll('.addons input:checked')]
      .reduce((sum, c) => sum + parseFloat(c.dataset.add), 0);
    updateEstimate();
  });
});

function updateEstimate() {
  const total = Math.round(est.service.base * est.size.mult + est.coat.add + est.addons);
  const priceEl = document.getElementById('estPrice');
  priceEl.textContent = `£${total}`;
  document.getElementById('estMeta').textContent =
    `${est.size.label} · ${est.coat.label} · ${est.service.label}`;
  const ul = document.getElementById('estIncludes');
  ul.innerHTML = (includesByService[est.service.value] || []).map(i => `<li>${i}</li>`).join('');
  priceEl.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }],
    { duration: 280, easing: 'ease-out' }
  );
}
updateEstimate();

// ---- Booking wizard ----
const form = document.getElementById('bookingForm');
const stepBtns = form.querySelectorAll('.step');
const panels = form.querySelectorAll('.step-panel');

function goToStep(n) {
  stepBtns.forEach(b => {
    const s = parseInt(b.dataset.step, 10);
    b.classList.toggle('is-active', s === n);
    b.classList.toggle('is-done', s < n);
  });
  panels.forEach(p => p.classList.toggle('is-active', parseInt(p.dataset.panel, 10) === n));
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

form.querySelectorAll('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => {
    const n = parseInt(btn.dataset.next, 10);
    // simple required validation for current panel
    const cur = btn.closest('.step-panel');
    const reqs = cur.querySelectorAll('[required]');
    let ok = true;
    reqs.forEach(r => {
      if (!r.value) { ok = false; r.style.outline = '2px solid #e26b1a'; }
      else r.style.outline = '';
    });
    if (ok) goToStep(n);
  });
});
form.querySelectorAll('[data-prev]').forEach(btn => {
  btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prev, 10)));
});
stepBtns.forEach(b => b.addEventListener('click', () => goToStep(parseInt(b.dataset.step, 10))));

form.addEventListener('submit', e => {
  e.preventDefault();
  const reqs = form.querySelectorAll('[required]');
  let ok = true;
  reqs.forEach(r => {
    if (!r.value || (r.type === 'checkbox' && !r.checked)) { ok = false; r.style.outline = '2px solid #e26b1a'; }
  });
  if (!ok) return;
  const data = new FormData(form);
  document.getElementById('confirmName').textContent = data.get('dogName') || 'your dog';
  goToStep(4);
  burst('🎉🐾✨');
});

// ---- Gallery flip ----
document.querySelectorAll('.floof').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('is-flipped'));
});

// ---- Reviews dots ----
const track = document.getElementById('reviews-track');
const dotsWrap = document.getElementById('reviews-dots');
const reviews = track.querySelectorAll('.review');
reviews.forEach((_, i) => {
  const d = document.createElement('span');
  if (i === 0) d.classList.add('is-active');
  dotsWrap.appendChild(d);
});
track.addEventListener('scroll', () => {
  const i = Math.round(track.scrollLeft / track.clientWidth);
  dotsWrap.querySelectorAll('span').forEach((d, idx) => d.classList.toggle('is-active', idx === i));
});

// ---- Chat widget ----
const fab = document.getElementById('chatFab');
const panel = document.getElementById('chatPanel');
const log = document.getElementById('chatLog');
const chatForm = document.getElementById('chatForm');
const chatText = document.getElementById('chatText');

fab.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  if (!panel.hidden) chatText.focus();
});
panel.querySelector('.chat-close').addEventListener('click', () => panel.hidden = true);

function botReply(q) {
  const t = q.toLowerCase();
  if (/price|cost|how much/.test(t)) return "Most full grooms run £30–£90 depending on size and coat. Try the price-it tool above for an instant estimate! 🐾";
  if (/mobile|come.*home|van/.test(t)) return "Yes! Our van travels within 10 miles of the studio. It's £20 on top of the regular service. Lovely for nervous or multi-dog homes. 🚐";
  if (/anxious|nervous|scared|reactive/.test(t)) return "Anxious dogs are our favourites. We offer a free 15-minute 'hello visit' so your dog can sniff around with no pressure. We never restrain or rush.";
  if (/puppy/.test(t)) return "Puppies from 12 weeks (after 2nd jabs) — short, gentle, treat-filled sessions to build confidence. £30 to start. 🐶";
  if (/senior|old/.test(t)) return "Senior dogs get padded mats, frequent breaks, and warm water. We pause whenever your old pal asks. ❤️";
  if (/service|offer|do you/.test(t)) return "We offer baths, full grooms, puppy intros, senior grooms, de-shed, spa days, nails, teeth, ears and mobile visits. Scroll up to the Services section for the full menu!";
  if (/book|appointment|when/.test(t)) return "You can book right now using the form on this page — we usually confirm within an hour by text. 📅";
  if (/hi|hello|hey|yo/.test(t)) return "Hello! 👋 What's your pup's name?";
  if (/thank|thanks/.test(t)) return "You're so welcome! Give your good dog a scratch from us. 🐾";
  return "Great question — pop your number into the booking form and Harry will text you a proper answer within an hour. 💬";
}

function pushMsg(text, who) {
  const div = document.createElement('div');
  div.className = `msg ${who}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function ask(q) {
  pushMsg(q, 'you');
  setTimeout(() => pushMsg(botReply(q), 'bot'), 450);
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const v = chatText.value.trim();
  if (!v) return;
  ask(v);
  chatText.value = '';
});
panel.querySelectorAll('.chat-quick button').forEach(b => {
  b.addEventListener('click', () => ask(b.dataset.q));
});

// ---- Paw cursor trail ----
const pawsLayer = document.getElementById('paws');
let lastPaw = 0;
window.addEventListener('pointermove', e => {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const now = Date.now();
  if (now - lastPaw < 70) return;
  lastPaw = now;
  const p = document.createElement('span');
  p.className = 'paw';
  p.textContent = '🐾';
  p.style.left = (e.clientX - 10) + 'px';
  p.style.top = (e.clientY - 10) + 'px';
  p.style.transform = `rotate(${(Math.random() * 60 - 30)}deg)`;
  pawsLayer.appendChild(p);
  setTimeout(() => p.remove(), 1400);
});

// ---- Confetti-ish burst ----
function burst(emoji) {
  const chars = [...emoji];
  for (let i = 0; i < 24; i++) {
    const span = document.createElement('span');
    span.className = 'paw';
    span.textContent = chars[i % chars.length];
    span.style.left = (50 + (Math.random() * 60 - 30)) + 'vw';
    span.style.top = '60vh';
    span.style.fontSize = (16 + Math.random() * 24) + 'px';
    span.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 200}px) rotate(${Math.random() * 360}deg)`;
    span.style.animationDuration = (1 + Math.random() * 1.4) + 's';
    pawsLayer.appendChild(span);
    setTimeout(() => span.remove(), 2200);
  }
}

// ---- Reveal on scroll ----
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'none';
      io.unobserve(e.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.section, .trust-item, .service, .review, .floof, .badges li, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  io.observe(el);
});
