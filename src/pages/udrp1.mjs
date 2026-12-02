import { icon, img, esc, preloadImg } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { udrp as t, quote } from '../data/content.mjs';
import { business, breadcrumbs, product, faq, video } from '../data/jsonld.mjs';
import { secHead, btn, shelf, videoFacade, quoteForm, moreBtn, acc, leadHtml } from '../components/parts.mjs';

const slide = (ctx, [name, alt, cap], i) => `
<figure class="slide">
  <span class="slide__n">${String(i + 1).padStart(2, '0')}</span>
  <div class="slide__media">${img(ctx, name, { alt, sizes: '(min-width: 700px) 440px, 78vw' })}</div>
  <figcaption>${cap}</figcaption>
</figure>`;

const specTable = (g) => `
<table class="spec-table">
  <caption class="sr-only">${g.title}</caption>
  <thead class="sr-only"><tr><th scope="col">Parametr techniczny</th><th scope="col">Wartość / Specyfikacja 2026</th></tr></thead>
  <tbody>
    ${g.rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}
  </tbody>
</table>`;

export default {
  id: 'udrp1',
  path: 'udrp-1/',
  title: t.title,
  description: t.description,
  preload: (ctx) => preloadImg(ctx, 'udrp1-hero', '(min-width: 1000px) 600px, 80vw'),
  jsonld: [
    business(),
    product(),
    faq(),
    video('udrp1', 'UDRP-1 maszyna do naprawy palet Düsseldorf: prezentacja wideo Mega-Tech', t.videoHead.lead),
    breadcrumbs([['Start', ''], ['Regeneracja palet', 'udrp-1/']]),
  ],
  render(ctx) {
    const h = t.hero;
    return `
<div class="subnav" data-subnav>
  <div class="container container--wide subnav__bar">
    <a class="subnav__title" href="#przeglad">UDRP-1</a>
    <nav class="subnav__links" aria-label="Sekcje strony">
      <a href="#przeglad">Przegląd</a>
      <a href="#gallery">Galeria</a>
      <a href="#video">Wideo</a>
      <a href="#specs">Dane techniczne</a>
      <a href="#faq">FAQ</a>
    </nav>
    ${btn('#quote', 'Zapytaj o wycenę', { size: 'sm' })}
  </div>
</div>

<section class="hero hero--pdp" id="przeglad" aria-labelledby="pdp-title">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="container container--wide hero__grid">
    <div class="hero__copy">
      <p class="badge">${icon('shield')}<span>${h.badge}</span></p>
      <h1 id="pdp-title" class="hero__title"><span class="hero__name">${h.name}</span><span class="hero__sub">${h.sub}</span></h1>
      <div class="hero__cta">
        ${btn('#quote', 'Zapytaj o wycenę UDRP-1', { size: 'lg' })}
        ${btn('tel:' + site.phoneHref, 'Zadzwoń: ' + site.phone, { kind: 'ghost', size: 'lg', ico: 'phone' })}
      </div>
      <div class="hero__lead-wrap">${leadHtml(h.lead, 'lead--sm')}</div>
    </div>
    <div class="hero__media">
      <div class="hero__stage">
        <span class="hero__shadow" aria-hidden="true"></span>
        ${img(ctx, 'udrp1-hero', { alt: 'UDRP-1 widok izometryczny 3/4 przód-lewa', sizes: '(min-width: 1000px) 600px, 80vw', eager: true, cls: 'hero__img' })}
      </div>
    </div>
  </div>
  <div class="container container--wide">
    <dl class="hero__stats hero__stats--4 reveal">
      ${h.strip.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="section section--alt" aria-labelledby="korzysci-h">
  <div class="container container--wide">
    ${secHead({ title: t.benefitsHead.title, lead: t.benefitsHead.lead, id: 'korzysci-h' })}
    <div class="benefits">
      ${t.benefits
        .map(
          (b, i) => `
      <article class="card card--light card--seg reveal" style="--d:${i * 70}ms">
        <div class="card__body">
          <span class="seg__icon">${icon(b.icon)}</span>
          <h3 class="card__title">${b.title}</h3>
        </div>
        ${moreBtn(b.title, `<h3 class="more__title">${b.title}</h3><p>${b.text}</p>`)}
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section" id="gallery" aria-labelledby="gallery-h">
  <div class="container container--wide">
    ${secHead({ title: t.galleryHead.title, lead: t.galleryHead.lead, id: 'gallery-h' })}
    <figure class="studio reveal">
      ${img(ctx, 'udrp1-studio', { alt: 'UDRP-1 widok izometryczny 3/4 przód-lewa, ujęcie studyjne', sizes: '(min-width: 1200px) 1120px, 92vw' })}
    </figure>
  </div>
  ${shelf({ label: 'Galeria zdjęć stanowiska', items: t.gallery.map((g, i) => slide(ctx, g, i)), cls: 'shelf--slides' })}
  <div class="container container--wide">
    <div class="dims reveal">
      <div class="dims__media">${img(ctx, 'udrp1-cad', { alt: t.cad.alt, sizes: '(min-width: 900px) 360px, 70vw' })}</div>
      <div class="dims__copy">
        <h3>${t.cad.title}</h3>
        <dl class="dims__stats">
          <div><dt>Gabaryty (dł. × szer. × wys.)</dt><dd>~1120 × 1050 × 2020 <small>mm</small></dd></div>
          <div><dt>Masa własna</dt><dd>~800 <small>kg</small></dd></div>
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="section section--dark" id="video" aria-labelledby="video-h">
  <div class="container container--wide video-sec">
    ${secHead({ title: t.videoHead.title, lead: t.videoHead.lead, id: 'video-h', dark: true })}
    ${videoFacade(ctx, 'udrp1')}
  </div>
</section>

<section class="section" id="specs" aria-labelledby="specs-h">
  <div class="container container--narrow">
    ${secHead({ title: t.specsHead.title, lead: t.specsHead.lead, id: 'specs-h' })}
    <div class="acc-list reveal">
      ${t.specs.map((g) => acc(g.title, specTable(g), { big: true })).join('')}
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="opcje-h">
  <div class="container container--wide">
    ${secHead({ title: t.optionsHead.title, lead: t.optionsHead.lead, id: 'opcje-h' })}
    <div class="options">
      ${t.options
        .map(
          (o, i) => `
      <article class="card card--light card--opt reveal" style="--d:${i * 80}ms">
        <div class="card__body">
          <span class="seg__icon">${icon('box')}</span>
          <p class="opt__dims">${o.dims}</p>
          <h3 class="card__title">${o.title}</h3>
        </div>
        ${moreBtn(o.title, `<h3 class="more__title">${o.title}</h3><p>${o.text}</p>`)}
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="container container--narrow">
    ${secHead({ title: t.faqHead.title, lead: t.faqHead.lead, id: 'faq-h' })}
    <div class="acc-list reveal">
      ${t.faq.map(([q, a]) => acc(q, `<p>${a}</p>`, { name: 'faq' })).join('')}
    </div>
  </div>
</section>

<section class="section section--alt quote" id="quote" aria-labelledby="quote-h">
  <div class="container container--wide quote__grid">
    <div class="quote__copy reveal">
      <h2 class="h2 h2--left" id="quote-h">${quote.title}</h2>
      ${leadHtml(quote.lead, 'lead--left')}
      <ul class="contact-lines">
        <li>${icon('phone')}<a href="tel:${site.phoneHref}">${site.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon('clock')}<span>Godziny pracy: ${site.hours}</span></li>
      </ul>
    </div>
    <div class="quote__card reveal">
      ${quoteForm(ctx, { id: 'q-udrp', subject: 0 })}
    </div>
  </div>
</section>`;
  },
};
