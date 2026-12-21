/* Parcours propres à ValueMate : le moment (totaux vérifiés par le calcul), le modèle aux couleurs du client,
   la question qui creuse, les chapitres de la vidéo, la lettre et le formulaire prérempli. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const nombre = (s) => parseFloat(String(s).replace(/[^\d,.-]/g, '').replace(',', '.'));
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      await page.goto(BASE + '/', { waitUntil: 'load' }); await attendrePret(page);
      await page.evaluate(() => document.querySelector('[data-devis]').scrollIntoView({ block: 'center' })); await attendre(3400);
      const lignes = [50400, 27600, 13200, 9000, 6000, 2800], cout = 49203;
      const lire = () => page.evaluate(() => ({ total: document.querySelector('[data-total]').textContent, marge: document.querySelector('[data-marge]').textContent, remise: document.querySelector('[data-remise]').textContent, etat: document.querySelector('[data-moment]').dataset.etat, fini: document.querySelector('[data-moment]').classList.contains('fini'), fin: document.querySelector('[data-fin-titre]').textContent }));
      const verifier = async (nom, attendu) => {
        const v = await lire(), m = (attendu - cout) / attendu * 100;
        if (Math.abs(nombre(v.total) - attendu) > 1) R.echec('moment', `${nom} : prix affiché ${v.total}, attendu ${Math.round(attendu)}`, { page: '/', taille });
        if (Math.abs(nombre(v.marge) - m) > 0.06) R.echec('moment', `${nom} : marge affichée ${v.marge}, attendue ${m.toFixed(1)}`, { page: '/', taille });
      };
      const base = lignes.reduce((a, b) => a + b, 0), ajuste = 50400 * 0.95 + 27600 + 13200 * 1.2 + 9000 + 6000 * 1.2 + 2800 * 1.2;
      await verifier('départ', base * 0.88);
      const tenir = async () => {
        await page.evaluate(() => { const m = document.querySelector('[data-micro]'); m.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, button: 0, bubbles: true })); });
        await attendre(1500);
        await page.evaluate(() => document.querySelector('[data-micro]').dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, bubbles: true })));
        for (let i = 0; i < 60; i++) { await attendre(200); if ((await lire()).etat === 'repos') break; }
        await attendre(1300);
      };
      await tenir(); await verifier('question 1', base * 0.94);
      await tenir(); await verifier('question 2', ajuste * 0.94);
      await tenir(); await attendre(1500); await verifier('question 3', (ajuste + 2400) * 0.94);
      const v = await lire();
      if (!v.fini) R.echec('moment', 'la fin ne s’affiche pas après les trois questions', { page: '/', taille });
      if (Math.abs(nombre(v.fin) - ((ajuste + 2400) * 0.94 - base * 0.88)) > 1) R.echec('moment', `gain annoncé « ${v.fin} »`, { page: '/', taille });
      await page.click('[data-recommencer]'); await attendre(1200); await verifier('recommencer', base * 0.88);
      await page.locator('[data-mo-curseur]').evaluate((e) => { e.value = 3; e.dispatchEvent(new Event('input', { bubbles: true })); }); await attendre(700); await verifier('remise à 3 %', base * 0.97);

      await page.goto(BASE + '/equipe-pricing', { waitUntil: 'load' }); await attendrePret(page);
      await page.evaluate(() => document.querySelector('[data-diapo]').scrollIntoView({ block: 'center' })); await attendre(700);
      await page.click('[data-teinte="#b91c1c"]'); await attendre(1400);
      const t = await page.evaluate(() => getComputedStyle(document.querySelector('.diapo-tete')).backgroundColor);
      if (t !== 'rgb(185, 28, 28)') R.echec('modèle', `couleur affichée ${t} après le choix du rouge`, { page: '/equipe-pricing', taille });
      for (const n of [4, 2, 2]) { await page.click('[data-creuser]'); await attendre(1400); const k = await page.locator('[data-creuse-barres] span').count(); if (k !== n) R.echec('question qui creuse', `${k} barres au lieu de ${n}`, { page: '/equipe-pricing', taille }); }

      await page.goto(BASE + '/demo?sujet=pricing', { waitUntil: 'load' }); await attendrePret(page);
      if ((await page.inputValue('#f-sujet')) !== 'pricing') R.echec('formulaire', 'sujet non prérempli par l’adresse', { page: '/demo', taille });
      await page.fill('#f-prenom', 'Anne'); await page.fill('#f-entreprise', 'Exemple SA'); await attendre(200);
      const l = await page.textContent('[data-l-nom]'); if (!/Anne/.test(l) || !/Exemple SA/.test(l)) R.echec('lettre', `« ${l} »`, { page: '/demo', taille });
      await page.click('[data-chapitre="64"]'); await attendre(500);
      if (!(await page.evaluate(() => document.querySelector('[data-lecteur]').classList.contains('en-lecture')))) R.echec('vidéo', 'un chapitre ne lance pas la lecture', { page: '/demo', taille });
    } finally { await ctx.close(); }
  }
}
