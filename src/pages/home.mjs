import { icon, img, preloadImg } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { home as t, machines, videos } from '../data/content.mjs';
import { business, breadcrumbs } from '../data/jsonld.mjs';
import { secHead, btn, linkArrow, shelf, pressSvg, moreBtn, readMore, leadHtml } from '../components/parts.mjs';

const panel = (p) => `<h3 class="more__title">${p.title}</h3><p>${p.text}</p>${p.note ? `<p class="more__note">${p.note}</p>` : ''}`;

const card = (p, cls, media = '', mediaCls = '') => `
<article class="card ${cls} reveal" style="--d:${(parseInt(p.n, 10) - 1) * 70}ms">
  <div class="card__body">
    <p class="card__n">${p.n}</p>
    <p class="card__big" aria-hidden="true"><span>${p.big}</span>${p.unit ? `<small>${p.unit}</small>` : ''}</p>
    <h3 class="card__title">${p.title}</h3>
  </div>
  ${media ? `<div class="card__media${mediaCls ? ' ' + mediaCls : ''}">${media}</div>` : ''}
  ${moreBtn(p.title, panel(p))}
</article>`;

const tile = (ctx, m) => `
<a class="tile" href="${ctx.href('steel-machines/')}#${m.id}">
  <span class="tile__code">${m.code}</span>
  <span class="tile__type">${m.type}</span>
  <span class="tile__media">${
    m.images.length ? img(ctx, m.images[0][0], { alt: m.images[0][1], sizes: '(min-width: 700px) 340px, 78vw' }) : pressSvg('press--tile')
  }</span>
  <span class="tile__more">Zobacz ${icon('chevron')}</span>
</a>`;

export default {
  id: 'home',
  path: '',
  title: t.title,
  description: t.description,
  preload: (ctx) => preloadImg(ctx, 'udrp1-hero', '(min-width: 1000px) 600px, 80vw'),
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
      <div class="hero__cta">
        ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { size: 'lg' })}
        ${linkArrow(ctx.href('udrp-1/'), 'Zobacz dane DTR 2026')}
      </div>
      ${readMore(
        h.moreLabel,
        `<p>${h.lead}</p>
         <ul class="points">${h.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
         <p class="facts">${h.facts}</p>
         <p class="facts">${h.trust}</p>`,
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

<section class="section section--alt" id="filary" aria-labelledby="filary-h">
  <div class="container container--wide">
    ${secHead({ title: t.pillarsHead.title, lead: t.pillarsHead.lead, id: 'filary-h' })}
    <div class="bento">
      ${card(pillars[0], 'card--dark card--s3', img(ctx, 'udrp1-front', { alt: 'UDRP-1 widok z przodu na stół roboczy', sizes: '(min-width: 1000px) 420px, 80vw' }))}
      ${card(pillars[1], 'card--light card--s3', img(ctx, 'udrp1-clamps', { alt: 'UDRP-1 zbliżenie na szczęki zaciskowe i stół roboczy', sizes: '(min-width: 1000px) 420px, 80vw', cls: 'fade-tl' }))}
      ${card(pillars[2], 'card--light card--s2', img(ctx, 'udrp1-rivet', { alt: 'UDRP-1 głowica nitująca z napędem obrotowym', sizes: '(min-width: 1000px) 260px, 60vw', cls: 'fade-lb' }), 'card__media--right')}
      ${card(pillars[3], 'card--dark card--s2', img(ctx, 'udrp1-panel', { alt: 'UDRP-1 panel operatorski Siemens LOGO! TDE i układ pneumatyczny', sizes: '(min-width: 1000px) 260px, 60vw' }))}
      ${card(pillars[4], 'card--light card--s2 card--t2', `<img class="card__mark" src="${ctx.asset('brand/mega-tech-mark.svg')}" alt="" width="271" height="343" loading="lazy">`, 'card__media--right')}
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
      <article class="card card--soft card--seg reveal" style="--d:${i * 90}ms">
        <div class="card__body">
          <span class="seg__icon">${icon(s.icon)}</span>
          <h3 class="card__title">${s.title}</h3>
        </div>
        ${moreBtn(s.title, `<h3 class="more__title">${s.title}</h3><p>${s.text}</p>`)}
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
      ${leadHtml(t.specs.lead)}
      <div class="btn-row">
        ${btn(ctx.href('udrp-1/'), 'Przejdź do strony UDRP-1', { kind: 'light' })}
        ${btn(`https://www.youtube.com/watch?v=${videos.udrp1.id}`, 'YouTube', { kind: 'outline-light', ext: true, ico: 'youtube' })}
      </div>
    </div>
    <div class="specs__media reveal">
      <span class="specs__glow" aria-hidden="true"></span>
      ${img(ctx, 'udrp1-right', { alt: 'UDRP-1 widok z prawej strony z gniazdami 230 V', sizes: '(min-width: 1000px) 460px, 80vw' })}
    </div>
  </div>
  <div class="container container--wide">
    <dl class="bigstats">
      ${t.specs.stats.map(([v, u, l], i) => `<div class="reveal" style="--d:${i * 70}ms"><dt>${l}</dt><dd><span>${v}</span><small>${u}</small></dd></div>`).join('')}
    </dl>
    <p class="specs__dims reveal"><span>${t.specs.dims[0]}</span><span aria-hidden="true">•</span><span>${t.specs.dims[1]}</span></p>
  </div>
</section>

<section class="section section--tight" aria-labelledby="cta-h">
  <div class="container container--wide">
    <div class="cta-panel reveal">
      <p class="eyebrow">${t.cta.eyebrow}</p>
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
