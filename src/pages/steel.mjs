import { icon, img } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { steel as t, machines, form, quote } from '../data/content.mjs';
import { business, breadcrumbs, video } from '../data/jsonld.mjs';
import { secHead, btn, videoFacade, quoteForm, pressSvg } from '../components/parts.mjs';

const product = (ctx, m, i) => {
  const [main, ...rest] = m.images;
  return `
<article class="product${i % 2 ? ' product--flip' : ''}" id="${m.id}" aria-labelledby="${m.id}-h">
  <div class="product__media reveal">
    <div class="product__stage">
      ${main ? img(ctx, main[0], { alt: main[1], sizes: '(min-width: 1000px) 520px, 90vw' }) : pressSvg('press--big')}
    </div>
    ${
      rest.length
        ? `<div class="product__thumbs">${rest
            .map(([n, alt]) => `<div class="product__thumb">${img(ctx, n, { alt, sizes: '(min-width: 1000px) 250px, 44vw' })}</div>`)
            .join('')}</div>`
        : ''
    }
  </div>
  <div class="product__copy reveal">
    <p class="eyebrow">${m.tag}</p>
    <h3 class="product__title" id="${m.id}-h"><span class="product__code">${m.code}</span><span class="sr-only">: </span><span class="product__name">${m.title}</span></h3>
    <p class="product__text">${m.text}</p>
    <dl class="product__specs">
      ${m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
    <div class="btn-row">
      ${btn('#quote', m.cta, { attrs: `data-prefill="${m.code}"` })}
      ${btn('tel:' + site.phoneHref, site.phone, { kind: 'ghost', ico: 'phone' })}
    </div>
  </div>
</article>`;
};

export default {
  id: 'steel',
  path: 'steel-machines/',
  title: t.title,
  description: t.description,
  jsonld: [
    business(),
    video('gb1', 'Giętarka do rur GB-1: prezentacja gięcia', 'Film prezentujący pracę giętarki beztrzpieniowej do rur GB-1.'),
    breadcrumbs([['Start', ''], ['Obróbka stali', 'steel-machines/']]),
  ],
  render(ctx) {
    return `
<section class="page-hero" aria-labelledby="steel-title">
  <div class="container container--narrow page-hero__inner">
    <p class="eyebrow reveal">${t.hero.eyebrow}</p>
    <h1 class="page-hero__title reveal" id="steel-title">${t.hero.title}</h1>
    <p class="lead reveal">${t.hero.lead}</p>
    <div class="btn-row btn-row--center reveal">
      ${btn('#quote', 'Zapytaj o wycenę maszyny', { size: 'lg' })}
      ${btn(ctx.href('udrp-1/'), 'Zobacz flagowe UDRP-1', { kind: 'ghost', size: 'lg' })}
      ${btn('tel:' + site.phoneHref, site.phone, { kind: 'ghost', size: 'lg', ico: 'phone' })}
    </div>
    <nav class="chips reveal" aria-label="Modele maszyn">
      ${machines.map((m) => `<a class="chip" href="#${m.id}">${m.code}</a>`).join('')}
    </nav>
  </div>
</section>

<section class="section section--alt catalog" aria-labelledby="katalog-h">
  <div class="container container--wide">
    ${secHead({ title: t.catalog.title, lead: t.catalog.lead, id: 'katalog-h' })}
    <div class="products">
      ${machines.map((m, i) => product(ctx, m, i)).join('')}
    </div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="film-h">
  <div class="container container--wide video-sec">
    ${secHead({ title: t.videoHead, id: 'film-h', dark: true })}
    ${videoFacade(ctx, 'gb1')}
  </div>
</section>

<section class="section" aria-labelledby="custom-h">
  <div class="container container--wide">
    <div class="custom reveal">
      <div class="custom__copy">
        <p class="eyebrow">${t.custom.eyebrow}</p>
        <h2 class="h2" id="custom-h">${t.custom.title}</h2>
        <p class="lead">${t.custom.text}</p>
        <div class="btn-row">
          ${btn('#quote', 'Skonsultuj projekt maszyny na zamówienie', { kind: 'light' })}
          ${btn(ctx.href('udrp-1/'), 'Zobacz flagowe UDRP-1', { kind: 'outline-light' })}
        </div>
      </div>
      <ul class="custom__list">
        ${t.custom.bullets.map((b) => `<li>${icon('check')}<span>${b}</span></li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<section class="section section--alt quote" id="quote" aria-labelledby="quote-h">
  <div class="container container--wide quote__grid">
    <div class="quote__copy reveal">
      <h2 class="h2 h2--left" id="quote-h">${form.title}</h2>
      <p class="lead lead--left">${form.lead}</p>
      <ul class="contact-lines">
        <li>${icon('phone')}<a href="tel:${site.phoneHref}">${site.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon('clock')}<span>Godziny pracy: ${site.hours}</span></li>
      </ul>
    </div>
    <div class="quote__card reveal">
      ${quoteForm(ctx, { id: 'q-steel', subject: 2 })}
    </div>
  </div>
</section>`;
  },
};
