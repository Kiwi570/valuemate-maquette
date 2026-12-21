/* Petites animations de l'accueil. Chacune se joue une fois, quand sa section entre à l'écran. */
import { boucle } from './socle/index.js?v=1';

const gsap = window.gsap, ST = window.ScrollTrigger;

/* Une fois, quand l'élément est visible. Au retour arrière et en secours, état final direct. */
export function unefois(el, fn, seuil = 0.45) {
  if (!el) return;
  const direct = document.documentElement.dataset.arrivee === 'retour';
  if (direct) { fn(true); return; }
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(false); } }, { threshold: seuil, rootMargin: '0px 0px -6% 0px' });
  io.observe(el);
}
const tous = (s, fn, seuil) => document.querySelectorAll(s).forEach((el) => unefois(el, (d) => fn(el, d), seuil));

/* Cent devis : chacun des 83 laisse tomber sa pièce sur la pile de sa colonne. */
function centDevis() {
  const scene = document.querySelector('[data-cent]');
  if (!scene) return;
  const feuilles = [...scene.querySelectorAll('.cent-devis i')], piles = [...scene.querySelectorAll('.pile')];
  if (document.documentElement.dataset.arrivee !== 'retour') gsap.set(scene.querySelectorAll('.pile b'), { autoAlpha: 0 });
  unefois(scene, (direct) => {
    scene.classList.add('joue');
    if (direct) { gsap.set(scene.querySelectorAll('.pile b'), { clearProps: 'opacity,visibility,transform' }); return; }
    feuilles.forEach((f) => { f.style.transitionDelay = '0s'; });
    piles.forEach((p, col) => {
      const perdues = feuilles.filter((f, i) => i % 10 === col && f.classList.contains('perd')).reverse();
      [...p.children].forEach((b, k) => {
        const f = perdues[k]; if (!f) return;
        const dy = f.getBoundingClientRect().top + f.offsetHeight / 2 - b.getBoundingClientRect().top, t = 0.15 + k * 0.2 + (col * 37 % 11) * 0.03;
        gsap.fromTo(b, { y: dy, autoAlpha: 1, scaleX: 0.5 }, { y: 0, scaleX: 1, duration: 0.62, delay: t, ease: 'bounce.out', immediateRender: false });
        gsap.fromTo(f, { rotation: 0 }, { rotation: col % 2 ? 9 : -9, duration: 0.14, delay: t, yoyo: true, repeat: 1 });
      });
    });
  }, 0.4);
  /* Le visiteur passe sur un devis : sa pièce remonte, le devis redevient blanc. */
  const sauver = (f, i) => {
    if (!scene.classList.contains('joue') || !f.classList.contains('perd') || f.classList.contains('sauve')) return;
    const b = [...piles[i % 10].children].reverse().find((x) => !x.dataset.rendue);
    if (!b) return;
    b.dataset.rendue = '1'; f.classList.add('sauve');
    const dy = f.getBoundingClientRect().top + f.offsetHeight / 2 - b.getBoundingClientRect().top;
    gsap.killTweensOf(b);
    gsap.to(b, { y: dy, scaleX: 0.4, duration: 0.45, ease: 'power2.in', onComplete() { gsap.set(b, { autoAlpha: 0 }); gsap.fromTo(f, { scale: 1.18 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }); } });
  };
  feuilles.forEach((f, i) => { f.addEventListener('pointerenter', () => sauver(f, i)); f.addEventListener('click', () => sauver(f, i)); });
}

/* Les câbles : mesurés, tracés l'un après l'autre, puis des points d'information circulent jusqu'au logo. */
function branchement() {
  const b = document.querySelector('[data-branchement]');
  if (!b) return;
  const svg = b.querySelector('[data-cables]'), centrale = b.querySelector('[data-centrale]'), sources = [...b.querySelectorAll('[data-source]')];
  const NS = 'http://www.w3.org/2000/svg';
  const traits = sources.map(() => { const p = document.createElementNS(NS, 'path'); p.setAttribute('pathLength', '1'); svg.append(p); return p; });
  const points = sources.map(() => { const p = document.createElementNS(NS, 'circle'); p.setAttribute('r', '8'); p.style.visibility = 'hidden'; svg.append(p); return p; });
  let courbes = [], branche = false;
  const mesurer = () => {
    const r = b.getBoundingClientRect(), c = centrale.getBoundingClientRect();
    if (!r.width) return;
    svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    const x1 = c.left - r.left + c.width * 0.03, y0 = c.top - r.top, h = c.height;
    courbes = sources.map((s, i) => {
      const q = s.getBoundingClientRect(), x0 = q.right - r.left + 8, y = q.top - r.top + q.height / 2, yf = y0 + h * (0.14 + i * 0.12), m = (x1 - x0) * 0.55;
      traits[i].setAttribute('d', `M${x0} ${y}C${x0 + m} ${y} ${x1 - m} ${yf} ${x1} ${yf}`);
      return [x0, y, x0 + m, y, x1 - m, yf, x1, yf];
    });
  };
  mesurer(); new ResizeObserver(mesurer).observe(b);
  const direct = document.documentElement.dataset.arrivee === 'retour';
  if (!direct) gsap.set(traits, { strokeDasharray: 1, strokeDashoffset: 1 });
  unefois(b, (d) => {
    sources.forEach((s, i) => gsap.delayedCall(d ? 0 : 0.15 + i * 0.28, () => {
      gsap.to(traits[i], { strokeDashoffset: 0, duration: d ? 0 : 0.7, ease: 'power2.inOut', onComplete() { s.classList.add('branchee'); gsap.fromTo(centrale, { scale: 1 }, { scale: 1.04, duration: 0.12, yoyo: true, repeat: 1 }); } });
    }));
    gsap.delayedCall(d ? 0 : 2.4, () => { branche = true; });
  }, 0.35);
  let suivi = null;
  sources.forEach((s, i) => { s.addEventListener('pointerenter', () => { suivi = i; }); s.addEventListener('pointerleave', () => { suivi = null; }); });
  boucle(b, (dt, t) => {
    if (!branche || !courbes.length) return;
    points.forEach((p, i) => {
      const k = ((t * (suivi === i ? 0.95 : 0.32) + i * 0.23) % 1.25), c = courbes[i];
      if (k > 1) { p.style.visibility = 'hidden'; return; }
      const u = 1 - k, x = u * u * u * c[0] + 3 * u * u * k * c[2] + 3 * u * k * k * c[4] + k * k * k * c[6], y = u * u * u * c[1] + 3 * u * u * k * c[3] + 3 * u * k * k * c[5] + k * k * k * c[7];
      p.style.visibility = 'visible'; p.setAttribute('cx', x.toFixed(1)); p.setAttribute('cy', y.toFixed(1));
    });
  });
}

/* La fiche de poste se remplit à mesure que la section avance. */
function fiche() {
  const f = document.querySelector('[data-fiche]');
  if (!f || !ST) return;
  const champs = [...f.querySelectorAll('[data-champ]')], etapes = [...document.querySelectorAll('[data-etape]')];
  let n = -1;
  const poser = (k) => {
    if (k === n) return; n = k;
    champs.forEach((c, i) => c.classList.toggle('rempli', i < k));
    etapes.forEach((e, i) => e.classList.toggle('faite', i < k));
    f.classList.toggle('complete', k >= 4);
  };
  if (document.documentElement.dataset.arrivee === 'retour') { poser(4); return; }
  poser(0);
  unefois(f, () => { [1, 2, 3, 4].forEach((k) => gsap.delayedCall(0.25 + (k - 1) * 0.75, () => poser(k))); }, 0.5);
}

/* Questions : ouverture sans à-coup ; la crêpe saute (ou la bougie danse) à la dernière. */
export function questions() {
  document.querySelectorAll('[data-faq] details, details[data-repli]').forEach((d) => {
    const corps = d.querySelector('.faq-corps'), titre = d.querySelector('summary');
    const crepe = () => {
      const vol = d.querySelector('.crepe-vol'); if (!vol) return;
      sauter(d);
    };
    titre.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.open) {
        gsap.to(corps, { height: 0, duration: 0.35, ease: 'power2.inOut', onComplete() { d.open = false; corps.style.height = ''; ST && ST.refresh(); } });
      } else {
        d.open = true; const h = corps.scrollHeight;
        gsap.fromTo(corps, { height: 0 }, { height: h, duration: 0.45, ease: 'power3.out', onComplete() { corps.style.height = ''; ST && ST.refresh(); } });
        gsap.delayedCall(0.35, crepe);
      }
    });
  });
}
export function sauter(racine) {
  const vol = racine.querySelector('.crepe-vol'), tour = racine.querySelector('.crepe-tour');
  if (!vol) return;
  if (racine.querySelector('.gateau')) { gsap.fromTo(tour, { rotation: 0 }, { rotation: 14, duration: 0.16, yoyo: true, repeat: 9, transformOrigin: '50% 100%' }); gsap.fromTo(vol, { scaleY: 1 }, { scaleY: 0.9, duration: 0.2, yoyo: true, repeat: 3, transformOrigin: '50% 100%' }); return; }
  gsap.timeline().to(vol, { y: -104, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 1 }, 0).fromTo(tour, { rotation: 0 }, { rotation: 360, duration: 1, ease: 'none', transformOrigin: '50% 50%' }, 0).set(tour, { rotation: 0 });
}

/* La photo glisse un peu dans la fenêtre du logo, à l'opposé de la souris. */
function fenetre() {
  const h = document.querySelector('.hero'), photo = document.querySelector('.hero-photo');
  if (!h || !photo || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  gsap.set(photo, { scale: 1.06 });
  const x = gsap.quickTo(photo, 'xPercent', { duration: 0.9, ease: 'power3.out' }), y = gsap.quickTo(photo, 'yPercent', { duration: 0.9, ease: 'power3.out' });
  h.addEventListener('pointermove', (e) => { const r = h.getBoundingClientRect(); x(-((e.clientX - r.left) / r.width - 0.5) * 4.4); y(-((e.clientY - r.top) / r.height - 0.5) * 4.4); }, { passive: true });
  h.addEventListener('pointerleave', () => { x(0); y(0); });
}

export function accueil() {
  if (!gsap) return;
  fenetre();
  centDevis();
  tous('[data-gain]', (el) => el.classList.add('joue'), 0.6);
  tous('.porte-scene', (el) => el.classList.add('joue'), 0.6);
  branchement();
  fiche();
  questions();
}
