/* ValueMate : effets propres au projet. Le socle gère l'ouverture, les transitions, l'en-tête, les mesures et les effets posés par attributs. */
import { demarrer, versObjet, quand } from './socle/index.js?v=2';
import { moment } from './moment.js?v=2';
import { accueil } from './accueil.js?v=2';
import { pages, lancerCadran } from './pages.js?v=2';

const gsap = window.gsap;
const existe = (s) => document.querySelector(s);

/* La réponse au centre du logo : « 12 % » demandé, « 6 % » conseillé, l'un après l'autre. */
function reponseDuLogo() {
  const r = existe('[data-hero-reponse]');
  if (!r) return;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(r);
  quand('pret', () => setInterval(() => { if (visible && !document.hidden) r.classList.toggle('conseil'); }, 2600));
}

/* Le premier écran de l'accueil arrive : le titre monte, le reste suit. */
const heros = (tl, a) => {
  if (!existe('.hero-ligne')) return;
  tl.fromTo('.hero-ligne', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, a)
    .fromTo('.hero-intro, .hero-actions', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.09, ease: 'power3.out' }, a + 0.2);
};

demarrer({
  preparer() {
    reponseDuLogo();
    moment();
    accueil();
    pages();
  },
  /* Intro (2,3 s) : les deux bulles arrivent de part et d'autre, s'entrelacent, la voix passe entre elles ;
     le logo grandit jusqu'à la fenêtre de la page (même tracé) et le panneau s'ouvre. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-marque .marque-a', { x: -190, y: -60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0)
      .fromTo('.ouverture-marque .marque-b', { x: 190, y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0.08)
      .fromTo('.ouverture-barres', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3 }, 0.45)
      .fromTo('.ouverture-mot', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.35)
      .to('.ouverture-mot, .ouverture-barres', { opacity: 0, duration: 0.2 }, 0.98);
    versObjet(tl, { a: 1.05, duree: 0.6, ouverture: 0.65, echelleMax: 6 });
    heros(tl, 1.6);
    tl.call(lancerCadran, null, 1.9);
    return tl;
  },
  etatFinal() {
    if (gsap) gsap.set('.hero-ligne, .hero-intro, .hero-actions', { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    heros(tl, 0.15);
    tl.call(lancerCadran, null, 0.35);
  },
});
