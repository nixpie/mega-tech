import { icon, img, preloadImg } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { home as t, machines, videos } from '../data/content.mjs';
import { business, breadcrumbs } from '../data/jsonld.mjs';
import { btn, linkArrow, shelf, pressSvg, readMore, leadHtml, acc } from '../components/parts.mjs';

const tile = (ctx, m) => `
<a class="tile" href="${ctx.href('steel-machines/')}#${m.id}">
  <span class="tile__code">${m.code}</span>
  <span class="tile__type">${m.type}</span>
  <span class="tile__media">${
    m.images.length ? img(ctx, m.images[0][0], { alt: m.images[0][1], sizes: '(min-width: 700px) 340px, 78vw' }) : pressSvg('press--tile')
  }</span>
  <span class="tile__more">Zobacz ${icon('chevron')}</span>
</a>`;

/* Pięć filarów: krok = liczba + tytuł + opis (zwinięty pod „Opis”) + zdjęcie na własnym panelu.
   Na komputerze (z ruchem) sekcja jest przypięta i przewija kroki (story.js, GSAP ScrollTrigger),
   na telefonie to karuzela, bez JS i przy reduced-motion: zwykła lista. */
const SHOT_SIZES = '(min-width: 960px) 560px, 84vw';
const stepMedia = [
  { tone: 'dark', html: (ctx) => img(ctx, 'udrp1-front', { alt: 'UDRP-1 widok z przodu na stół roboczy', sizes: SHOT_SIZES }) },
  { tone: 'light', html: (ctx) => img(ctx, 'udrp1-clamps', { alt: 'UDRP-1 zbliżenie na szczęki zaciskowe i stół roboczy', sizes: SHOT_SIZES, cls: 'fade-tl' }) },
  { tone: 'light', html: (ctx) => img(ctx, 'udrp1-rivet', { alt: 'UDRP-1 głowica nitująca z napędem obrotowym', sizes: '(min-width: 960px) 340px, 60vw', cls: 'fit-h fade-lb' }) },
  { tone: 'dark', html: (ctx) => img(ctx, 'udrp1-panel', { alt: 'UDRP-1 panel operatorski Siemens LOGO! TDE i układ pneumatyczny', sizes: '(min-width: 960px) 460px, 70vw', cls: 'fit-h fade-rt' }) },
  { tone: 'light', html: (ctx) => `<img class="step__mark" src="${ctx.asset('brand/mega-tech-mark.svg')}" alt="" width="271" height="343" loading="lazy">` },
];

const step = (ctx, p, m) => `
<article class="step" data-tone="${m.tone}">
  <div class="step__copy">
    <p class="step__big${/^\d+$/.test(p.big) ? '' : ' step__big--word'}"><span>${p.big}</span>${p.unit ? `<small>${p.unit}</small>` : ''}</p>
    <h3 class="step__title">${p.title}</h3>
    ${p.note ? `<p class="step__note">${p.note}</p>` : ''}
    ${readMore('Opis', `<p>${p.text}</p>`, 'step__more')}
  </div>
  <div class="step__shot">${m.html(ctx)}</div>
</article>`;

export default {
  id: 'home',
  path: '',
  title: t.title,
  description: t.description,
  preload: (ctx) => preloadImg(ctx, 'udrp1-hero', '(min-width: 1000px) 600px, 80vw'),
  jsonld: [business(), breadcrumbs([['Start', '']])],
  render(ctx) {
    const h = t.hero;
    return `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="container container--wide hero__grid">
    <div class="hero__copy">
      <h1 id="hero-title" class="hero__title"><span class="hero__name">${h.name}</span><span class="hero__sub">${h.sub}</span></h1>
      <div class="hero__cta">
        ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { size: 'lg' })}
        ${linkArrow(ctx.href('udrp-1/'), 'Zobacz dane DTR 2026')}
      </div>
      ${readMore(
        h.moreLabel,
        `<p>${h.lead}</p>
         <ul class="points">${h.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
         <p class="facts">${h.facts}</p>`,
        'hero__more'
      )}
    </div>
    <div class="hero__media">
      <div class="hero__stage">
        <span class="hero__shadow" aria-hidden="true"></span>
        ${img(ctx, 'udrp1-hero', { alt: 'Stanowisko UDRP-1 do naprawy palet Düsseldorf, ujęcie główne', sizes: '(min-width: 1000px) 600px, 80vw', eager: true, cls: 'hero__img' })}
      </div>
    </div>
  </div>
</section>

<section class="story" id="filary" data-story aria-labelledby="filary-h">
  <div class="container container--wide story__head">
    <h2 class="h2" id="filary-h">${t.pillarsHead.title}</h2>
    <p class="lead story__lead">${t.pillarsHead.lead}</p>
  </div>
  ${shelf({ label: 'Pięć filarów konstrukcji UDRP-1', items: t.pillars.map((p, i) => step(ctx, p, stepMedia[i])), cls: 'story__shelf' })}
  <ol class="story__dots" aria-hidden="true">${t.pillars.map(() => '<li></li>').join('')}</ol>
</section>

<section class="section" aria-labelledby="segmenty-h">
  <div class="container container--wide split">
    <h2 class="h2 h2--left split__head" id="segmenty-h">${t.segmentsHead.title}</h2>
    <div class="acc-list split__body">
      ${t.segments.map((s) => acc(s.title, `<p>${s.text}</p>`, { name: 'seg', big: true })).join('')}
    </div>
  </div>
</section>

<section class="section section--dark specs" id="dane" aria-labelledby="dane-h">
  <div class="container container--wide specs__grid">
    <div class="specs__copy">
      <h2 class="h2" id="dane-h">${t.specs.title}</h2>
      ${leadHtml(t.specs.lead)}
      <dl class="specs__list">
        ${t.specs.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
      <div class="btn-row">
        ${btn(ctx.href('udrp-1/'), 'Przejdź do strony UDRP-1', { kind: 'light' })}
        ${btn(`https://www.youtube.com/watch?v=${videos.udrp1.id}`, 'YouTube', { kind: 'outline-light', ext: true, ico: 'youtube' })}
      </div>
    </div>
    <figure class="specs__media">
      ${img(ctx, 'udrp1-cad', { alt: t.specs.cadAlt, sizes: '(min-width: 960px) 460px, 78vw', cls: 'specs__cad' })}
    </figure>
  </div>
</section>

<section class="section section--tight" aria-labelledby="cta-h">
  <div class="container container--wide">
    <div class="cta-panel">
      <h2 class="h2" id="cta-h">${t.cta.title}</h2>
      ${leadHtml(t.cta.lead)}
      <div class="btn-row btn-row--center">
        ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { kind: 'light', size: 'lg' })}
        ${btn('tel:' + site.phoneHref, site.phone, { kind: 'outline-light', size: 'lg', ico: 'phone' })}
      </div>
    </div>
  </div>
</section>

<section class="section section--shelf" id="stal" aria-labelledby="stal-h">
  <div class="container container--wide steel-head">
    <h2 class="h2 h2--left reveal" id="stal-h">${t.steelHead.title}</h2>
    ${linkArrow(ctx.href('steel-machines/'), t.steelHead.link, { cls: 'reveal' })}
  </div>
  ${shelf({ label: 'Maszyny do obróbki stali', items: machines.map((m) => tile(ctx, m)), cls: 'shelf--tiles' })}
</section>`;
  },
};
