/* Pièces communes : la marque (deux bulles entrelacées), le micro, les barres de voix, la flèche. */
import { html, brut } from '../../outils/gabarit.mjs';

export const BULLE_A = 'M149 348V142a16 16 0 0 1 16-16H327a16 16 0 0 1 16 16V289a16 16 0 0 1-16 16H198Z';
export const BULLE_B = 'M433 420V214a16 16 0 0 0-16-16H255a16 16 0 0 0-16 16V361a16 16 0 0 0 16 16H384Z';

/* Le logo en traits : chaque bulle dans son groupe, pour pouvoir bouger seule. */
export const marque = (classe = '', trait = 13, attrs = '') => html`<svg class="marque ${classe}" viewBox="139 116 304 314" aria-hidden="true" focusable="false"${brut(attrs ? ' ' + attrs : '')}><g fill="none" stroke="currentColor" stroke-width="${trait}" stroke-linejoin="round"><g class="marque-a"><path d="${BULLE_A}"/></g><g class="marque-b"><path d="${BULLE_B}"/></g></g></svg>`;

/* Fenêtres en forme de bulle, en proportions de leur boîte : union du logo, bulle de gauche, bulle de droite. */
const norme = (x0, y0, l, h) => (pts) => pts.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${((x - x0) / l).toFixed(4)},${((y - y0) / h).toFixed(4)}`);
const bulleAbs = (n, rx, ry, miroir) => (miroir
  ? `M${n('433,420')} L${n('433,214')} A${rx},${ry} 0 0 0 ${n('417,198')} L${n('255,198')} A${rx},${ry} 0 0 0 ${n('239,214')} L${n('239,361')} A${rx},${ry} 0 0 0 ${n('255,377')} L${n('384,377')} Z`
  : `M${n('149,348')} L${n('149,142')} A${rx},${ry} 0 0 1 ${n('165,126')} L${n('327,126')} A${rx},${ry} 0 0 1 ${n('343,142')} L${n('343,289')} A${rx},${ry} 0 0 1 ${n('327,305')} L${n('198,305')} Z`);
export function decoupes() {
  const u = norme(139, 116, 304, 314), a = norme(149, 126, 194, 222), b = norme(239, 198, 194, 222);
  const f = (v) => v.toFixed(4);
  return html`<svg class="decoupes" width="0" height="0" aria-hidden="true" focusable="false"><defs>
<clipPath id="fenetre-logo" clipPathUnits="objectBoundingBox"><path d="${bulleAbs(u, f(16 / 304), f(16 / 314), false)}"/><path d="${bulleAbs(u, f(16 / 304), f(16 / 314), true)}"/></clipPath>
<clipPath id="fenetre-a" clipPathUnits="objectBoundingBox"><path d="${bulleAbs(a, f(16 / 194), f(16 / 222), false)}"/></clipPath>
<clipPath id="fenetre-b" clipPathUnits="objectBoundingBox"><path d="${bulleAbs(b, f(16 / 194), f(16 / 222), true)}"/></clipPath>
</defs></svg>`;
}

export const micro = () => html`<svg class="icone-micro" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="17" y="6" width="14" height="24" rx="7" fill="currentColor"/><path d="M10 23a14 14 0 0 0 28 0M24 37v6M17 43h14" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`;
export const fleche = () => html`<svg class="icone-fleche" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const barres = (n = 5, classe = '') => html`<span class="barres ${classe}" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<i style="--i:${i}"></i>`)}</span>`;

/* Le rendez-vous : le vrai Calendly du client, dans un nouvel onglet. */
export const lienDemo = (c, texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.donnees.liens.calendly}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}><span>${texte}</span>${fleche()}</a>`;

export const euros = (c, n) => {
  const s = new Intl.NumberFormat(c.l === 'fr' ? 'fr-FR' : 'en-GB').format(n).replace(/[\u202f\u00a0]/g, ' ');
  return c.l === 'fr' ? `${s} €` : `€${s}`;
};
