import { icon } from '../lib/h.mjs';
import { site, mapsLink } from '../data/site.mjs';
import { contact as t, footer as footerText } from '../data/content.mjs';
import { business, breadcrumbs } from '../data/jsonld.mjs';
import { btn, mapFacade, quoteForm, leadHtml } from '../components/parts.mjs';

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
    <div class="reveal">${leadHtml(t.hero.lead)}</div>
    <div class="btn-row btn-row--center reveal">
      ${btn('tel:' + site.phoneHref, site.phone, { size: 'lg', ico: 'phone' })}
      ${btn('mailto:' + site.email, site.email, { kind: 'ghost', size: 'lg', ico: 'mail' })}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="container container--wide">
    <div class="facts-grid">
      <div class="fact reveal">
        <span class="fact__icon">${icon('pin')}</span>
        <h2>Dane rejestrowe i adres zakładu</h2>
        <address>
          <strong>${site.legalName}</strong><br>
          ${site.street}<br>${site.zip} ${site.city}, ${site.country}
        </address>
        <p class="muted">NIP: ${site.nip} • Rok założenia: ${site.founded}</p>
      </div>
      <div class="fact reveal" style="--d:80ms">
        <span class="fact__icon">${icon('phone')}</span>
        <h2>Kontakt telefoniczny i e-mail</h2>
        <p><a href="tel:${site.phoneHref}">${site.phone}</a><br><a href="mailto:${site.email}">${site.email}</a></p>
        <p class="muted"><a href="${site.youtube}" target="_blank" rel="noopener noreferrer">YouTube @megatech3332</a></p>
      </div>
      <div class="fact reveal" style="--d:160ms">
        <span class="fact__icon">${icon('clock')}</span>
        <h2>Godziny pracy i obsługa eksportu</h2>
        <p>Poniedziałek–Piątek: 08:00–16:00</p>
        <p class="muted">${t.hoursNote} ${footerText.contactNote}</p>
      </div>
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
      ${leadHtml(t.formHead.lead, 'lead--left')}
      <div class="quote__card">
        ${quoteForm(ctx, { id: 'q-contact', subject: 0 })}
      </div>
    </div>
  </div>
</section>`;
  },
};
