import { icon } from '../lib/h.mjs';
import { site, mapsLink } from '../data/site.mjs';
import { contact as t, form } from '../data/content.mjs';
import { business, breadcrumbs } from '../data/jsonld.mjs';
import { btn, mapFacade, quoteForm } from '../components/parts.mjs';

export default {
  id: 'contact',
  path: 'contact/',
  title: t.title,
  description: t.description,
  jsonld: [business(), breadcrumbs([['Start', ''], ['Kontakt', 'contact/']])],
  render(ctx) {
    return `
<section class="page-hero" aria-labelledby="contact-title">
  <div class="container container--narrow page-hero__inner">
    <p class="eyebrow reveal">${t.hero.eyebrow}</p>
    <h1 class="page-hero__title reveal" id="contact-title">${t.hero.title}</h1>
    <p class="lead reveal">${t.hero.lead}</p>
    <div class="btn-row btn-row--center reveal">
      ${btn('tel:' + site.phoneHref, site.phone, { size: 'lg', ico: 'phone' })}
      ${btn('mailto:' + site.email, site.email, { kind: 'ghost', size: 'lg', ico: 'mail' })}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="container container--wide">
    <div class="info-cards">
      <article class="info-card reveal">
        <span class="info-card__icon">${icon('pin')}</span>
        <h2>Dane rejestrowe i adres zakładu</h2>
        <dl>
          <div><dt>Mega-Tech</dt><dd>${site.legalName}</dd></div>
          <div><dt>Adres</dt><dd>${site.street}<br>${site.zip} ${site.city}, ${site.country}</dd></div>
          <div class="two"><dt>NIP</dt><dd>${site.nip}</dd><dt>Rok założenia</dt><dd>${site.founded}</dd></div>
        </dl>
      </article>
      <article class="info-card reveal" style="--d:80ms">
        <span class="info-card__icon">${icon('phone')}</span>
        <h2>Kontakt telefoniczny i e-mail</h2>
        <dl>
          <div><dt>Telefon</dt><dd><a href="tel:${site.phoneHref}">${site.phone}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
          <div><dt>YouTube</dt><dd><a href="${site.youtube}" target="_blank" rel="noopener noreferrer">YouTube @megatech3332</a></dd></div>
        </dl>
      </article>
      <article class="info-card reveal" style="--d:160ms">
        <span class="info-card__icon">${icon('clock')}</span>
        <h2>Godziny pracy i obsługa eksportu</h2>
        <dl>
          <div><dt>Godziny otwarcia</dt><dd>Poniedziałek–Piątek: 08:00–16:00</dd></div>
          <div><dt>Dostawy</dt><dd>${t.hoursNote}</dd></div>
        </dl>
      </article>
    </div>
  </div>
</section>

<section class="section section--alt quote" id="quote" aria-labelledby="quote-h">
  <div class="container container--wide contact-split">
    <div class="contact-split__map reveal">
      <h2 class="h3" id="map-h">${t.mapTitle}</h2>
      <p class="mono muted">GPS: ${site.geo.lat}, ${site.geo.lng}</p>
      ${mapFacade(t.mapTitle)}
      <p>${btn(mapsLink, 'Otwórz dojazd w Google Maps', { kind: 'ghost', ext: true, ico: 'external' })}</p>
    </div>
    <div class="contact-split__form reveal">
      <h2 class="h2 h2--left" id="quote-h">${t.formHead.title}</h2>
      <p class="lead lead--left">${t.formHead.lead}</p>
      <div class="quote__card">
        <h3 class="form__title">${form.title}</h3>
        <p class="form__lead">${form.lead}</p>
        ${quoteForm(ctx, { id: 'q-contact', subject: 0 })}
      </div>
    </div>
  </div>
</section>`;
  },
};
