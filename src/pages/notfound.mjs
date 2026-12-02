import { site } from '../data/site.mjs';
import { btn } from '../components/parts.mjs';

export default {
  id: 'notfound',
  path: '404.html',
  file: '404.html',
  title: 'Nie znaleziono strony | Mega-Tech',
  description: 'Strona, której szukasz, nie istnieje. Wróć do strony głównej Mega-Tech.',
  jsonld: [],
  absoluteLinks: true,                      // 404 bywa serwowana z dowolnej głębokości adresu
  render(ctx) {
    return `
<section class="page-hero page-hero--404">
  <div class="container container--narrow page-hero__inner">
    <p class="eyebrow">Błąd 404</p>
    <h1 class="page-hero__title">Nie znaleziono strony</h1>
    <p class="lead">Adres mógł się zmienić albo strona została przeniesiona. Przejdź do oferty lub zadzwoń: ${site.phone}.</p>
    <div class="btn-row btn-row--center">
      ${btn(ctx.href(''), 'Strona główna', { size: 'lg' })}
      ${btn(ctx.href('udrp-1/'), 'Regeneracja palet UDRP-1', { kind: 'ghost', size: 'lg' })}
      ${btn(ctx.href('contact/'), 'Kontakt', { kind: 'ghost', size: 'lg' })}
    </div>
  </div>
</section>`;
  },
};
