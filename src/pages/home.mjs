import { icon, img, preloadImg } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { home as t, machines, videos } from '../data/content.mjs';
import { business, breadcrumbs } from '../data/jsonld.mjs';
import { secHead, btn, linkArrow, shelf, pressSvg } from '../components/parts.mjs';

const card = (ctx, p, cls, media, mediaCls = '') => `
<article class="card ${cls} reveal" style="--d:${(parseInt(p.n, 10) - 1) * 70}ms">
  <div class="card__body">
    <p class="card__n">${p.n}</p>
    <p class="card__big" aria-hidden="true"><span>${p.big}</span>${p.unit ? `<small>${p.unit}</small>` : ''}</p>
    <h3 class="card__title">${p.title}</h3>
    <p class="card__text">${p.text}</p>
    ${p.note ? `<p class="card__note">${p.note}</p>` : ''}
  </div>
  ${media ? `<div class="card__media${mediaCls ? ' ' + mediaCls : ''}">${media}</div>` : ''}
</article>`;

const tile = (ctx, m) => `
<a class="tile" href="${ctx.href('steel-machines/')}#${m.id}">
  <span class="tile__code">${m.code}</span>
  <span class="tile__text">${m.short}</span>
  <span class="tile__media">${
    m.images.length
      ? img(ctx, m.images[0][0], { alt: m.images[0][1], sizes: '(min-width: 700px) 340px, 78vw' })
      : pressSvg('press--tile')
  }</span>
  <span class="tile__more">Obróbka stali ${icon('chevron')}</span>
</a>`;

export default {
  id: 'home',
  path: '',
  title: t.title,
  description: t.description,
  preload: (ctx) => preloadImg(ctx, 'udrp1-hero', '(min-width: 1000px) 560px, 80vw'),
  jsonld: [business(), breadcrumbs([['Start', '']])],
  render(ctx) {
    const h = t.hero;
    const pillars = t.pillars;
    return `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="container container--wide hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">${h.eyebrow}</p>
      <h1 id="hero-title" class="hero__title"><span class="hero__name">${h.name}</span><span class="hero__sub">${h.sub}</span></h1>
      <p class="hero__lead">${h.lead}</p>
      <div class="hero__cta">
        ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { size: 'lg' })}
        ${linkArrow(ctx.href('udrp-1/'), 'Zobacz dane DTR 2026')}
      </div>
      <ul class="hero__points">
        ${h.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}
      </ul>
    </div>
    <div class="hero__media">
      <div class="hero__stage">
        <span class="hero__shadow" aria-hidden="true"></span>
        ${img(ctx, 'udrp1-hero', { alt: 'Stanowisko UDRP-1 do naprawy palet Düsseldorf, ujęcie główne', sizes: '(min-width: 1000px) 560px, 80vw', eager: true, cls: 'hero__img' })}
      </div>
    </div>
  </div>
  <div class="container container--wide">
    <dl class="hero__stats reveal">
      ${h.stats.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="trust" aria-label="Mega-Tech w skrócie">
  <div class="container container--wide">
    <ul class="trust__list">
      ${t.trust.map(([l, v]) => `<li class="reveal"><span>${l}</span><strong>${v}</strong></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--alt" id="filary" aria-labelledby="filary-h">
  <div class="container container--wide">
    ${secHead({ title: t.pillarsHead.title, lead: t.pillarsHead.lead, id: 'filary-h' })}
    <div class="bento">
      ${card(ctx, pillars[0], 'card--dark card--s3', img(ctx, 'udrp1-front', { alt: 'UDRP-1 widok z przodu na stół roboczy', sizes: '(min-width: 1000px) 420px, 80vw' }))}
      ${card(ctx, pillars[1], 'card--light card--s3', img(ctx, 'udrp1-clamps', { alt: 'UDRP-1 zbliżenie na szczęki zaciskowe i stół roboczy', sizes: '(min-width: 1000px) 420px, 80vw', cls: 'fade-tl' }))}
      ${card(ctx, pillars[2], 'card--light card--s2', img(ctx, 'udrp1-rivet', { alt: 'UDRP-1 głowica nitująca z napędem obrotowym', sizes: '(min-width: 1000px) 260px, 60vw', cls: 'fade-lb' }), 'card__media--right')}
      ${card(ctx, pillars[3], 'card--dark card--s2', img(ctx, 'udrp1-panel', { alt: 'UDRP-1 panel operatorski Siemens LOGO! TDE i układ pneumatyczny', sizes: '(min-width: 1000px) 260px, 60vw' }))}
      ${card(ctx, pillars[4], 'card--light card--s2 card--t2', `<img class="card__mark" src="${ctx.asset('brand/mega-tech-mark.svg')}" alt="" width="271" height="343" loading="lazy">`, 'card__media--right')}
      <article class="card card--brand card--s6 card--dtr reveal">
        <div class="card__body">
          <p class="badge badge--glass">${icon('shield')}<span>${t.dtrCard.badge}</span><i class="mono">${t.dtrCard.code}</i></p>
          <h3 class="card__title">${t.dtrCard.title}</h3>
          ${btn(ctx.href('udrp-1/'), t.dtrCard.cta, { kind: 'light', ico: '' })}
        </div>
        <dl class="dtr-rows">
          ${t.dtrCard.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </article>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="segmenty-h">
  <div class="container container--wide">
    ${secHead({ title: t.segmentsHead.title, lead: t.segmentsHead.lead, id: 'segmenty-h' })}
    <div class="segments">
      ${t.segments
        .map(
          (s, i) => `
      <article class="segment reveal" style="--d:${i * 90}ms">
        <span class="segment__icon">${icon(s.icon)}</span>
        <p class="segment__n">B2B • 0${i + 1}</p>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--dark specs" id="dane" aria-labelledby="dane-h">
  <div class="container container--wide specs__grid">
    <div class="specs__copy reveal">
      <p class="eyebrow">${t.specs.eyebrow}</p>
      <h2 class="h2" id="dane-h">${t.specs.title}</h2>
      <p class="lead">${t.specs.text}</p>
      <div class="btn-row">
        ${btn(ctx.href('udrp-1/'), 'Przejdź do strony UDRP-1', { kind: 'light' })}
        ${btn(`https://www.youtube.com/watch?v=${videos.udrp1.id}`, 'YouTube', { kind: 'outline-light', ext: true, ico: 'youtube' })}
      </div>
    </div>
    <div class="specs__media reveal">
      <span class="specs__glow" aria-hidden="true"></span>
      ${img(ctx, 'udrp1-right', { alt: 'UDRP-1 widok z prawej strony z gniazdami 230 V', sizes: '(min-width: 1000px) 480px, 80vw' })}
    </div>
  </div>
  <div class="container container--wide">
    <dl class="bigstats">
      ${t.specs.stats.map(([v, u, l], i) => `<div class="reveal" style="--d:${i * 70}ms"><dd><span>${v}</span><small>${u}</small></dd><dt>${l}</dt></div>`).join('')}
    </dl>
    <p class="specs__dims reveal"><span>${t.specs.dims[0]}</span><span aria-hidden="true">•</span><span>${t.specs.dims[1]}</span></p>
  </div>
</section>

<section class="section section--tight" aria-labelledby="cta-h">
  <div class="container container--wide">
    <div class="cta-panel reveal">
      <p class="eyebrow">${t.cta.eyebrow}</p>
      <h2 class="h2" id="cta-h">${t.cta.title}</h2>
      <p class="lead">${t.cta.text}</p>
      <div class="btn-row btn-row--center">
        ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { kind: 'light', size: 'lg' })}
        ${btn(ctx.href('contact/') + '#quote', 'Kontakt', { kind: 'outline-light', size: 'lg' })}
        ${btn('tel:' + site.phoneHref, site.phone, { kind: 'outline-light', size: 'lg', ico: 'phone' })}
      </div>
    </div>
  </div>
</section>

<section class="section section--shelf" id="stal" aria-labelledby="stal-h">
  <div class="container container--wide steel-head">
    <div>
      <h2 class="h2 h2--left reveal" id="stal-h">${t.steelHead.title}</h2>
      <p class="lead lead--left reveal">${t.steelHead.lead}</p>
    </div>
    ${linkArrow(ctx.href('steel-machines/'), t.steelHead.link, { cls: 'reveal' })}
  </div>
  ${shelf({ label: 'Maszyny do obróbki stali', items: machines.map((m) => tile(ctx, m)), cls: 'shelf--tiles' })}
</section>`;
  },
};
