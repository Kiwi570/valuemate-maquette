/* Le moment de l'accueil : « Tenez le micro ».
   Le visiteur règle la remise d'un devis, choisit une question, garde le doigt sur le micro. Pricie répond, le devis se corrige.
   Le micro de l'appareil n'est jamais utilisé : la question s'écrit pendant que le bouton est tenu. */
import { boucle, etat } from './socle/index.js?v=2';

const gsap = window.gsap;

export function moment() {
  const mo = document.querySelector('[data-moment]');
  if (!mo || !gsap) return;
  const $ = (s) => mo.querySelector(s), $$ = (s) => [...mo.querySelectorAll(s)];
  const { textes: T, devis: D } = JSON.parse($('[data-mo-textes]').textContent);
  const fr = etat.langue !== 'en';
  const nf = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  const euros = (n) => (fr ? `${nf.format(Math.round(n))}\u00a0€` : `€${nf.format(Math.round(n))}`);
  const pc = (n, d = 0) => new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n) + (fr ? '\u00a0%' : '%');

  const curseur = $('[data-mo-curseur]'), micro = $('[data-micro]'), consigne = $('[data-consigne]'), anneau = $('[data-anneau]');
  const question = $('[data-question]'), reponse = $('[data-reponse]'), cadre = $('[data-pricie]'), pieces = $$('[data-pieces] i');
  const boutons = $$('[data-q]');
  const s = { remise: D.depart, ajuste: false, frais: false, faites: new Set(), choix: 1, avant: null, touche: false };
  const vu = { total: 0, marge: 0, cout: 0 };
  let voix = 0, cibleVoix = 0, foyer = 'micro', tenu = false, debutTenue = 0, avance = 0, mots = [], seq = null;

  /* ---------- Le devis ---------- */
  const brutTotal = () => D.lignes.reduce((t, l) => t + l.montant * (s.ajuste ? 1 + l.ajuste / 100 : 1), 0) + (s.frais ? D.frais : 0);
  const net = (r = s.remise) => brutTotal() * (1 - r / 100);
  const ecrire = () => {
    $('[data-total]').textContent = euros(vu.total);
    $('[data-marge]').textContent = pc(vu.marge, 1);
    $('[data-cout]').textContent = `− ${euros(vu.cout)}`;
    $('[data-jauge]').style.transform = `scaleX(${(vu.marge / 100).toFixed(4)})`;
  };
  function calculer(duree = 0.7) {
    const total = net(), b = { total, marge: ((total - D.cout) / total) * 100, cout: brutTotal() - total };
    gsap.to(vu, { ...b, duration: duree, ease: 'power2.out', overwrite: true, onUpdate: ecrire });
    $('[data-remise]').textContent = pc(s.remise);
    curseur.style.setProperty('--v', `calc(16px + (100% - 32px) * ${s.remise / 20})`);
    const avant = pieces.filter((p) => p.classList.contains('la')).length;
    pieces.forEach((p, i) => { p.style.setProperty('--de', Math.min(avant, s.remise)); p.classList.toggle('la', i < s.remise); });
  }
  const total0 = net(); Object.assign(vu, { total: total0, marge: ((total0 - D.cout) / total0) * 100, cout: brutTotal() - total0 });
  curseur.value = s.remise;
  curseur.style.setProperty('--v', `calc(16px + (100% - 32px) * ${s.remise / 20})`);
  curseur.addEventListener('input', () => { s.touche = true; invitation = false; if (glissade) glissade.kill(); s.remise = +curseur.value; calculer(0.35); });
  let glissade = null, invitation = false;
  const glisser = (vers, duree = 0.9) => {
    const o = { r: s.remise };
    if (glissade) glissade.kill();
    glissade = gsap.to(o, { r: vers, duration: duree, ease: 'power2.inOut', onUpdate() { const r = Math.round(o.r); if (r !== s.remise) { s.remise = r; curseur.value = r; calculer(0.3); } } });
  };

  /* ---------- Pricie : deux courts extraits de la vraie vidéo de démonstration ---------- */
  const videos = {};
  for (const nom of ['ecoute', 'parle']) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none' });
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.innerHTML = `<source src="/assets/video/pricie-${nom}.webm" type="video/webm"><source src="/assets/video/pricie-${nom}.mp4" type="video/mp4">`;
    cadre.append(v); videos[nom] = v;
  }
  let visible = false;
  const jouer = (nom) => {
    for (const [k, v] of Object.entries(videos)) {
      if (k === nom && visible) { const p = v.play(); if (p) p.then(() => { if (nom === enCours) { Object.values(videos).forEach((x) => x.classList.toggle('joue', x === v)); } }).catch(() => {}); } else v.pause();
    }
  };
  let enCours = 'ecoute';
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { Object.values(videos).forEach((v) => { v.preload = 'auto'; }); jouer(enCours); } else { Object.values(videos).forEach((v) => v.pause()); taire(); }
  }, { rootMargin: '80px' }).observe(cadre);
  const mimer = (nom) => { enCours = nom; jouer(nom); };

  /* ---------- Sa voix, seulement si le visiteur la demande ---------- */
  const boutonVoix = $('[data-voix]'), synth = window.speechSynthesis;
  let parleFort = false;
  function taire() { if (synth) synth.cancel(); }
  const prononcer = (t) => {
    if (!parleFort || !synth) return;
    taire();
    const u = new SpeechSynthesisUtterance(t.replace(/[\u00a0\u202f]/g, ' '));
    u.lang = fr ? 'fr-FR' : 'en-GB'; u.rate = 1.04;
    const liste = synth.getVoices().filter((v) => v.lang.replace('_', '-').startsWith(u.lang.slice(0, 2)));
    const choisie = liste.find((v) => /Audrey|Amélie|Aurélie|Marie|Google français|Serena|Kate|Samantha|Google UK English Female/i.test(v.name)) || liste[0];
    if (choisie) u.voice = choisie;
    synth.speak(u);
  };
  if (synth && boutonVoix) {
    boutonVoix.hidden = false;
    boutonVoix.addEventListener('click', () => {
      parleFort = !parleFort;
      boutonVoix.setAttribute('aria-pressed', String(parleFort));
      boutonVoix.querySelector('span').textContent = parleFort ? T.voixOn : T.voixOff;
      if (parleFort) prononcer(reponse.textContent); else taire();
    });
    window.addEventListener('pagehide', taire);
  }

  /* ---------- L'échange ---------- */
  const etatMo = (e, texte) => { mo.dataset.etat = e; if (texte) consigne.textContent = texte; };
  const enMots = (el, texte) => {
    el.textContent = '';
    const out = texte.split(/( )/).map((m) => { if (m === ' ') { el.append(' '); return null; } const sp = document.createElement('span'); sp.className = 'm'; sp.textContent = m; el.append(sp); return sp; }).filter(Boolean);
    return out;
  };
  const choisir = (n) => {
    s.choix = n;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.q === n)));
  };
  boutons.forEach((b) => b.addEventListener('click', () => {
    if (mo.dataset.etat !== 'repos') return;
    choisir(+b.dataset.q);
    b.scrollIntoView({ block: 'nearest', inline: 'center' });
    gsap.fromTo(micro, { scale: 1 }, { scale: 1.1, duration: 0.18, yoyo: true, repeat: 1, clearProps: 'transform' });
  }));

  function commencer() {
    if (mo.dataset.etat !== 'repos') return;
    if (mo.classList.contains('fini')) reprendre();
    if (invitation) { invitation = false; if (glissade) glissade.kill(); s.remise = D.depart; curseur.value = D.depart; calculer(0.2); }
    tenu = true; debutTenue = performance.now(); avance = 0; s.touche = true;
    if (s.avant === null) s.avant = net();
    taire();
    mo.classList.add('parle-a');
    mots = enMots(question, T[`q${s.choix}`]);
    reponse.textContent = '…'; reponse.classList.add('pense');
    foyer = 'micro'; cibleVoix = 1;
    etatMo('ecoute', T.ecoute);
  }
  const relacher = () => { tenu = false; };
  function ecouter(dt) {
    if (mo.dataset.etat !== 'ecoute') return;
    avance = Math.min(1, avance + dt / (tenu ? 1.5 : 0.75));
    const n = Math.ceil(avance * mots.length);
    mots.forEach((m, i) => m.classList.toggle('dit', i < n));
    anneau.style.strokeDashoffset = String(1 - avance);
    if (avance >= 1) {
      if (tenu && performance.now() - debutTenue < 4500) { consigne.textContent = T.relachez; } else repondre();
    }
  }
  function repondre() {
    const q = s.choix;
    cibleVoix = 0.12; etatMo('pense', T.pense);
    gsap.delayedCall(0.7, () => {
      let texte = T[`r${q}`];
      if (q === 1) {
        const trop = s.remise > D.limite;
        texte = (trop ? T.r1non : T.r1oui).replace('{d}', s.remise).replace('{l}', D.limite).replace('{g}', euros(net(D.limite) - net()));
      }
      etatMo('parle', T.parle);
      reponse.classList.remove('pense');
      const r = enMots(reponse, texte);
      foyer = 'pricie'; cibleVoix = 0.9; mimer('parle'); prononcer(texte);
      agir(q);
      const o = { n: 0 };
      seq = gsap.to(o, { n: r.length, duration: Math.max(1.6, r.length * 0.085), ease: 'none', onUpdate() { r.forEach((m, i) => m.classList.toggle('dit', i < o.n)); }, onComplete: () => finir(q) });
    });
  }
  function agir(q) {
    if (q === 1) gsap.delayedCall(0.7, () => { mo.classList.add('politique'); if (s.remise > D.limite) glisser(D.limite, 1.1); });
    if (q === 2 && !s.ajuste) {
      D.lignes.filter((l) => l.ajuste).forEach((l, i) => gsap.delayedCall(0.6 + i * 0.5, () => {
        const li = $(`[data-ligne="${l.id}"]`), o = { v: l.montant };
        li.classList.add('change');
        gsap.to(o, { v: l.montant * (1 + l.ajuste / 100), duration: 0.6, onUpdate() { li.querySelector('[data-montant]').textContent = euros(o.v); } });
        if (i === 0) { s.ajuste = true; gsap.delayedCall(1.2, () => calculer(1)); }
      }));
    }
    if (q === 3 && !s.frais) gsap.delayedCall(0.8, () => { s.frais = true; $('[data-ligne="frais"]').classList.add('change'); calculer(0.9); });
  }
  function finir(q) {
    seq = null; s.faites.add(q); cibleVoix = 0; mimer('ecoute'); anneau.style.strokeDashoffset = '1';
    boutons.find((b) => +b.dataset.q === q).classList.add('faite');
    const reste = [1, 2, 3].find((n) => !s.faites.has(n));
    if (!reste) {
      etatMo('repos', T.micro);
      gsap.delayedCall(1.1, () => {
        if (s.remise > D.limite) glisser(D.limite, 0.5);
        $('[data-fin-titre]').textContent = T.finTitre.replace('{g}', euros(Math.max(0, net(Math.min(s.remise, D.limite)) - s.avant)));
        mo.classList.add('fini', 'parle-a');
        onde = 1; consigne.textContent = T.reprendre;
      });
      return;
    }
    choisir(reste);
    const b = boutons.find((x) => +x.dataset.q === reste);
    const boite = b.parentElement; if (boite.scrollWidth > boite.clientWidth + 2) boite.scrollTo({ left: b.offsetLeft - boite.clientWidth * 0.12, behavior: 'smooth' });
    etatMo('repos', T.encore);
  }
  function reprendre() {
    mo.classList.remove('fini', 'parle-a', 'politique');
    Object.assign(s, { remise: D.depart, ajuste: false, frais: false, choix: 1, avant: null }); s.faites.clear();
    curseur.value = D.depart;
    $$('.change').forEach((l) => l.classList.remove('change')); boutons.forEach((b) => b.classList.remove('faite'));
    D.lignes.forEach((l) => { $(`[data-ligne="${l.id}"] [data-montant]`).textContent = euros(l.montant); });
    calculer(); choisir(1); reponse.textContent = T.bonjour; etatMo('repos', T.micro);
  }
  $('[data-recommencer]').addEventListener('click', () => { reprendre(); micro.focus({ preventScroll: true }); });

  micro.addEventListener('pointerdown', (e) => { if (e.button > 0) return; try { micro.setPointerCapture(e.pointerId); } catch {} commencer(); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) micro.addEventListener(ev, relacher);
  micro.addEventListener('contextmenu', (e) => e.preventDefault());
  micro.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) commencer(); } });
  micro.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); relacher(); } });
  micro.addEventListener('click', (e) => { if (e.detail === 0) { commencer(); relacher(); } });

  /* ---------- L'onde : une rangée de barres sur toute la largeur, et des cercles qui partent de celui qui parle ---------- */
  const toile = $('[data-mo-onde]'), ctx = toile.getContext('2d');
  let L = 0, H = 0, dpr = 1, posMicro = { x: 0, y: 0, r: 60 }, posPricie = { x: 0, y: 0 }, souris = -9999, onde = 0, cercles = [], prochain = 0;
  const mesurer = () => {
    const b = mo.getBoundingClientRect(), m = micro.getBoundingClientRect(), p = cadre.getBoundingClientRect();
    dpr = Math.min(1.25, window.devicePixelRatio || 1); L = b.width; H = b.height;
    toile.width = Math.round(L * dpr); toile.height = Math.round(H * dpr);
    if (m.width) posMicro = { x: m.left - b.left + m.width / 2, y: m.top - b.top + m.height / 2, r: m.width / 2 };
    posPricie = { x: p.left - b.left + p.width / 2, y: p.top - b.top + p.height / 2 };
  };
  new ResizeObserver(mesurer).observe(mo); mesurer();
  mo.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') souris = e.clientX; }, { passive: true });
  mo.addEventListener('pointerleave', () => { souris = -9999; });
  const bruit = (x, t) => 0.5 + 0.28 * Math.sin(x * 0.9 + t * 7.1) + 0.22 * Math.sin(x * 2.3 - t * 4.3);
  boucle(toile, (dt, t) => {
    ecouter(dt);
    voix += (cibleVoix - voix) * Math.min(1, dt * 7);
    onde = Math.max(0, onde - dt * 0.8);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, L, H);
    const pas = L < 700 ? 11 : 16, ep = L < 700 ? 4 : 6, n = Math.ceil(L / pas), hMax = Math.min(H * 0.16, posMicro.r * 1.9);
    const cx = foyer === 'micro' ? posMicro.x : posPricie.x;
    for (let i = 0; i <= n; i++) {
      const x = i * pas, d = Math.abs(x - cx) / L, env = Math.exp(-d * d * (foyer === 'micro' ? 9 : 5));
      if (Math.abs(x - posMicro.x) < posMicro.r + 22) continue;
      const pres = Math.max(0, 1 - Math.abs(x - souris) / 130);
      const h = ep + hMax * (voix * env * bruit(i, t) + 0.05 * (1 + Math.sin(i * 0.35 + t * 1.6)) + 0.22 * pres * pres + onde * 0.5 * bruit(i, t * 1.4));
      const vif = Math.min(1, voix * env * 1.3 + pres * 0.5);
      ctx.fillStyle = foyer === 'micro' && voix > 0.15 ? `rgba(255,183,3,${(0.18 + 0.82 * vif).toFixed(3)})` : `rgba(142,202,230,${(0.2 + 0.7 * vif).toFixed(3)})`;
      ctx.beginPath(); ctx.roundRect(x - ep / 2, posMicro.y - h / 2, ep, h, ep / 2); ctx.fill();
    }
    prochain -= dt;
    if (voix > 0.5 && prochain <= 0) { prochain = 0.5; cercles.push({ x: foyer === 'micro' ? posMicro.x : posPricie.x, y: foyer === 'micro' ? posMicro.y : posPricie.y, r: posMicro.r, c: foyer === 'micro' ? '255,183,3' : '142,202,230' }); }
    cercles = cercles.filter((c) => c.r < L * 0.62);
    for (const c of cercles) {
      c.r += dt * (L * 0.34);
      ctx.strokeStyle = `rgba(${c.c},${(0.42 * (1 - c.r / (L * 0.62))).toFixed(3)})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.stroke();
    }
  }, { lourde: true });

  /* Invitation : la remise glisse un peu toute seule, une fois, tant que le visiteur n'a rien touché. */
  let invite = false;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || invite) return;
    invite = true;
    gsap.delayedCall(0.9, () => { if (!s.touche) { invitation = true; glisser(16, 0.6); } });
    gsap.delayedCall(1.9, () => { if (!s.touche) glisser(D.depart, 0.6); });
    gsap.delayedCall(2.6, () => { invitation = false; });
  }, { threshold: 0.55 }).observe($('[data-devis]'));
}
