/* Effets propres aux pages intérieures. Chaque fonction ne fait rien si sa section n'est pas sur la page. */
import { boucle } from './socle/index.js?v=2';
import { unefois, sauter } from './accueil.js?v=2';

const gsap = window.gsap, ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const retour = () => document.documentElement.dataset.arrivee === 'retour';

/* Cinq rapports se rangent en pile, puis une phrase sort. */
function rapports() {
  const s = $('[data-rapports]'); if (!s) return;
  const f = $$('.rapport', s), p = $('.rapport-phrase', s), n = f.length;
  const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 62%', end: 'bottom 66%', scrub: 0.6 } });
  /* La pile se range au carré : seuls les bords des rapports du dessous dépassent, leurs titres s'effacent. */
  f.forEach((r, i) => tl.fromTo(r, { x: 0, y: 0, xPercent: (i - 2) * 38, yPercent: (i - 2) ** 2 * 4, rotation: (i - 2) * 8, scale: 1 }, { x: 0, y: 0, xPercent: (i - 4) * 2.2, yPercent: -16 + (i - 4) * 2.2, rotation: (i - 4) * 2.4, scale: 0.88, duration: 1, ease: 'power1.inOut' }, 0));
  tl.to(f.slice(0, -1).map((r) => r.firstElementChild), { autoAlpha: 0, duration: 0.25 }, 0.6);
  tl.fromTo(p, { scale: 0.2, x: 0, xPercent: -50, y: -150, autoAlpha: 0 }, { scale: 1, x: 0, xPercent: -50, y: 0, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.6)' }, 0.72);
}

function axe() {
  const a = $('[data-axe]'); if (!a) return;
  const t = $('.axe-trait i', a), vertical = matchMedia('(max-width: 760px)').matches;
  gsap.fromTo(t, vertical ? { scaleY: 0 } : { scaleX: 0 }, { ...(vertical ? { scaleY: 1 } : { scaleX: 1 }), ease: 'none', scrollTrigger: { trigger: a, start: 'top 80%', end: 'bottom 62%', scrub: 0.5 } });
}

/* Trois phrases, trois tuiles : elles s'allument l'une après l'autre, ou sous la souris. */
function phrases() {
  const z = $('[data-phrases]'), mur = $('[data-mur]'); if (!z || !mur) return;
  const li = $$('[data-phrase]', z); let k = 0, main = false, vu = true;
  const allumer = (n) => {
    li.forEach((x) => x.classList.toggle('allumee', +x.dataset.phrase === n));
    $$('.tuile', mur).forEach((t) => t.classList.toggle('allumee', +t.dataset.tuile === n));
    mur.classList.toggle('trie', n > 0);
  };
  new IntersectionObserver(([e]) => { vu = e.isIntersecting; }).observe(mur);
  setInterval(() => { if (main || !vu || document.hidden) return; k = (k % 3) + 1; allumer(k); }, 2400);
  li.forEach((x) => { const n = +x.dataset.phrase; for (const ev of ['pointerenter', 'focus', 'click']) x.addEventListener(ev, () => { main = true; k = n; allumer(n); }); for (const ev of ['pointerleave', 'blur']) x.addEventListener(ev, () => { main = false; }); });
  $$('[data-tuile]', mur).forEach((t) => { t.addEventListener('pointerenter', () => { main = true; k = +t.dataset.tuile; allumer(k); }); t.addEventListener('pointerleave', () => { main = false; }); });
}

/* Le modèle prend la couleur choisie : un volet passe, la page est dessous. */
function modele() {
  const d = $('[data-diapo]'), boutons = $$('[data-teinte]'); if (!d) return;
  const voile = $('.diapo-voile', d), graphe = $$('.diapo-graphe i', d);
  let tl = null;
  const mettre = (b, anime = true) => {
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const c = b.dataset.teinte;
    if (!anime) { d.style.setProperty('--t', c); return; }
    if (tl) tl.progress(1);
    d.style.setProperty('--tn', c);
    tl = gsap.timeline().set(voile, { transformOrigin: '0 50%' }).fromTo(voile, { scaleX: 0 }, { scaleX: 1, duration: 0.34, ease: 'power2.in' }).add(() => d.style.setProperty('--t', c))
      .set(voile, { transformOrigin: '100% 50%' }).to(voile, { scaleX: 0, duration: 0.42, ease: 'power2.out' }).fromTo(graphe, { scaleY: 0.1 }, { scaleY: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(1.6)' }, 0.5);
  };
  boutons.forEach((b) => b.addEventListener('click', () => { main = true; mettre(b); }));
  let main = false;
  unefois(d, (direct) => { if (direct) return; gsap.delayedCall(0.6, () => { if (!main) mettre(boutons[1]); }); gsap.delayedCall(2.4, () => { if (!main) mettre(boutons[0]); }); }, 0.6);
}

/* Chaque question ouvre la barre en cause en barres plus fines. */
function creuser() {
  const g = $('[data-creuse]'), b = $('[data-creuser]'); if (!g || !b) return;
  const niveaux = JSON.parse($('[data-creuse-textes]').textContent), boite = $('[data-creuse-barres]', g), rep = $('[data-creuse-reponse]'), fil = $$('[data-creuse-fil] li', g);
  let n = 0;
  const poser = () => {
    const d = niveaux[n];
    boite.replaceChildren(...d.noms.map((nom, i) => { const s = document.createElement('span'); s.style.setProperty('--h', `${d.hauteurs[i]}%`); if (i === d.vif) s.className = 'vif'; const x = document.createElement('i'), t = document.createElement('b'); t.textContent = nom; if (i === d.vif) { const e = document.createElement('em'); e.textContent = d.tag; x.append(e); } s.append(x, t); return s; }));
    /* Le chemin de l'analyse : un niveau de plus à chaque question, le niveau en cours en orange. */
    fil.forEach((li, k) => { li.hidden = k > n; li.classList.toggle('ici', k === n); });
    gsap.fromTo($$('i', boite), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.07, ease: 'back.out(1.5)' });
    gsap.fromTo($$('em', boite), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.35, delay: 0.45 });
    gsap.fromTo(fil[n], { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.4 });
    rep.textContent = d.reponse; b.firstElementChild.textContent = d.question;
  };
  b.addEventListener('click', () => {
    const vif = $('.vif', boite), autres = $$('span:not(.vif)', boite); n = (n + 1) % niveaux.length;
    gsap.timeline({ onComplete: poser }).to(autres, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.25, ease: 'power2.in' }, 0).to(vif, { flexGrow: 4, duration: 0.4, ease: 'power3.inOut' }, 0.1);
  });
  unefois(g, (d) => { if (!d) gsap.fromTo($$('i', boite), { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.12, ease: 'back.out(1.4)' }); }, 0.5);
}

/* 7 000 points, un par membre du Club : dispersés, puis réunis dans les deux bulles du logo. La souris les écarte. */
function points() {
  const c = $('[data-points]'); if (!c) return;
  const x2 = c.getContext('2d'), N = 7000;
  const A = new Path2D('M149 348V142a16 16 0 0 1 16-16H327a16 16 0 0 1 16 16V289a16 16 0 0 1-16 16H198Z'), B = new Path2D('M433 420V214a16 16 0 0 0-16-16H255a16 16 0 0 0-16 16V361a16 16 0 0 0 16 16H384Z');
  const t = document.createElement('canvas'); t.width = 600; t.height = 560; const tx = t.getContext('2d');
  /* Tirage dans la forme : les contours plus serrés que l'intérieur, l'intersection en jaune. */
  let graine = 7; const alea = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };
  const cx = new Float32Array(N), cy = new Float32Array(N), type = new Uint8Array(N);
  tx.lineWidth = 12;
  for (let i = 0; i < N;) {
    const x = 139 + alea() * 304, y = 116 + alea() * 314, a = tx.isPointInPath(A, x, y), b = tx.isPointInPath(B, x, y), bord = tx.isPointInStroke(A, x, y) || tx.isPointInStroke(B, x, y);
    if (!(a || b || bord)) continue;
    if (!bord && alea() > (a && b ? 0.62 : 0.2)) continue;
    cx[i] = x - 291; cy[i] = y - 273; type[i] = bord ? 1 : a && b ? 2 : 0; i++;
  }
  const px = new Float32Array(N), py = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N), gx = new Float32Array(N), gy = new Float32Array(N);
  let L = 0, H = 0, dpr = 1, sx = -9999, sy = -9999, pret = false, age = 0;
  const mesurer = () => {
    const r = c.getBoundingClientRect(); if (!r.width) return;
    dpr = Math.min(1.5, devicePixelRatio || 1); L = r.width; H = r.height; c.width = L * dpr; c.height = H * dpr;
    const petit = innerWidth <= 760, e = Math.min(L * (petit ? 0.8 : 0.7) / 304, H * (petit ? 0.8 : 0.7) / 314), ox = L * (petit ? 0.5 : 0.56), oy = H * (petit ? 0.56 : 0.54);
    for (let i = 0; i < N; i++) { gx[i] = ox + cx[i] * e; gy[i] = oy + cy[i] * e; if (!pret) { const a = i * 2.399963, d = Math.sqrt(i / N) * Math.max(L, H) * 0.85; px[i] = retour() ? gx[i] : ox + Math.cos(a) * d; py[i] = retour() ? gy[i] : oy + Math.sin(a) * d; } }
    pret = true; age = 0;
  };
  mesurer(); new ResizeObserver(mesurer).observe(c);
  const s = c.closest('section');
  s.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); sx = e.clientX - r.left; sy = e.clientY - r.top; age = 0; }, { passive: true });
  s.addEventListener('pointerleave', () => { sx = sy = -9999; });
  const teintes = ['#4f8fb0', '#e6f2f9', '#ffb703'];
  const trame = (dt, tps) => {
    age += dt; const k = Math.min(1, dt * 60), R = 92;
    const raideur = 0.035 * k, frein = Math.pow(0.84, k);
    x2.setTransform(dpr, 0, 0, dpr, 0, 0); x2.clearRect(0, 0, L, H);
    const onde = Math.sin(tps * 0.9) * 2.2;
    for (let i = 0; i < N; i++) {
      const bx = gx[i] + Math.sin(tps * 1.1 + cy[i] * 0.03) * 2.4, by = gy[i] + Math.cos(tps * 0.8 + cx[i] * 0.03) * 2.4 + onde * 0.3;
      vx[i] += (bx - px[i]) * raideur; vy[i] += (by - py[i]) * raideur;
      const dx = px[i] - sx, dy = py[i] - sy, d2 = dx * dx + dy * dy;
      if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 5 * k; vx[i] += (dx / d) * f; vy[i] += (dy / d) * f; }
      vx[i] *= frein; vy[i] *= frein; px[i] += vx[i] * k; py[i] += vy[i] * k;
    }
    for (let q = 0; q < 3; q++) { x2.fillStyle = teintes[q]; const w = q === 0 ? 1.8 : 2.3; for (let i = 0; i < N; i++) if (type[i] === q) x2.fillRect(px[i], py[i], w, w); }
  };
  boucle(c, trame, { lourde: true });
  if (retour()) trame(0.016, 0);
}

function deuxBulles() {
  const d = $('[data-deux-bulles]'); if (!d) return;
  const st = { trigger: d, start: 'top 88%', end: 'top 22%', scrub: 0.6 }, v = matchMedia('(max-width: 760px)').matches;
  const tl = gsap.timeline({ scrollTrigger: st });
  const dx = v ? 0 : Math.min(54, innerWidth * 0.035);
  tl.fromTo('.db-a', { x: -dx, y: 14, rotation: -2 }, { x: 0, y: 0, rotation: 0, duration: 1 }, 0).fromTo('.db-b', { x: dx, y: v ? 40 : 60, rotation: v ? 0 : 2 }, { x: 0, y: 0, rotation: 0, duration: 1 }, 0)
    .fromTo('.db-centre', { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0, rotation: -30 }, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(1.8)' }, 0.66);
}

/* Trente minutes : l'aiguille fait son demi-tour, puis suit la souris sur le cadran. */
function cadran() {
  const c = $('[data-cadran]'); if (!c) return;
  const a = $('[data-aiguille]', c), m = $('[data-minutes]', c), t = $$('.cd-t', c), o = { v: retour() ? 30 : 0 };
  const poser = () => { const n = Math.round(o.v); a.style.setProperty('--a', `${o.v * 6}deg`); m.textContent = n; t.forEach((x, i) => x.classList.toggle('cd-d', i <= n)); };
  poser(); if (retour()) return;
  const vers = (v, d, e = 'power3.inOut') => gsap.to(o, { v, duration: d, ease: e, overwrite: true, onUpdate: poser });
  return () => {
    vers(30, 1.5);
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    c.addEventListener('pointermove', (ev) => { const r = c.getBoundingClientRect(); let g = Math.atan2(ev.clientX - r.left - r.width / 2, -(ev.clientY - r.top - r.height / 2)) * 180 / Math.PI; if (g < 0) g += 360; vers(Math.min(30, g / 6), 0.35, 'power2.out'); });
    c.addEventListener('pointerleave', () => vers(30, 0.9));
  };
}

function video() {
  const l = $('[data-lecteur]'); if (!l) return;
  const v = $('video', l), chap = $$('[data-chapitre]');
  const lire = (t) => { l.classList.add('en-lecture'); v.controls = true; const va = () => { if (t != null) v.currentTime = t; const p = v.play(); if (p) p.catch(() => {}); }; if (v.readyState >= 1) va(); else { v.preload = 'auto'; v.load(); v.addEventListener('loadedmetadata', va, { once: true }); } };
  $('[data-lecture]', l).addEventListener('click', () => { lire(null); v.focus(); });
  chap.forEach((b) => b.addEventListener('click', () => { lire(+b.dataset.chapitre); if (innerWidth <= 900) l.scrollIntoView({ block: 'center', behavior: 'smooth' }); }));
  v.addEventListener('timeupdate', () => { let c = null; chap.forEach((b) => { if (v.currentTime >= +b.dataset.chapitre - 0.2) c = b; }); chap.forEach((b) => (b === c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause(); }).observe(l);
}

/* La lettre se compose pendant que le visiteur remplit le formulaire. */
function lettre() {
  const l = $('[data-lettre]'), f = $('[data-formulaire][data-l-modeles]'); if (!l || !f) return;
  const [m1, m2, m3] = f.dataset.lModeles.split('|'), nom = $('[data-l-nom]', l), corps = $('[data-l-corps]', l);
  const maj = () => {
    const v = (n) => (f.elements[n]?.value || '').trim(), p = [];
    if (v('prenom')) p.push(m1.replace('{p}', [v('prenom'), v('nom')].filter(Boolean).join(' ')));
    if (v('entreprise')) p.push(m2.replace('{e}', v('entreprise')));
    nom.textContent = p.length ? `${p.join(' ')}.` : '';
    const t = v('message'); corps.textContent = t ? (t.length > 170 ? `${t.slice(0, 168)}…` : t) : m3;
  };
  f.addEventListener('input', () => { maj(); gsap.fromTo(l, { scale: 1.012 }, { scale: 1, duration: 0.25, overwrite: true }); });
  maj();
  unefois(l, (d) => { if (!d) gsap.fromTo(l, { rotation: -3, y: 40 }, { rotation: 0, y: 0, duration: 0.9, ease: 'back.out(1.6)' }); }, 0.4);
}

function crepePerdue() {
  const p = $('[data-perdue]'); if (!p) return;
  $('[data-sauter]')?.addEventListener('click', () => sauter(p));
  p.addEventListener('click', () => sauter(p));
  let n = 0; const id = setInterval(() => { if (document.hidden) return; sauter(p); if (++n > 20) clearInterval(id); }, 3600);
}

let demarrerCadran = null;
export function pages() {
  if (!gsap) return;
  $$('[data-jouer]').forEach((el) => unefois(el, () => el.classList.add('joue'), 0.35));
  $$('[data-tour]').forEach((el) => unefois(el, () => el.classList.add('joue'), 0.4));
  rapports(); axe(); phrases(); modele(); creuser(); points(); deuxBulles(); video(); lettre(); crepePerdue();
  demarrerCadran = cadran();
}
export const lancerCadran = () => { if (demarrerCadran) { demarrerCadran(); demarrerCadran = null; } };
