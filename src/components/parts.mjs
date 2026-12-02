import { esc, icon, img } from '../lib/h.mjs';
import { site, mapsLink, mapsEmbed } from '../data/site.mjs';
import { form as formText, videos } from '../data/content.mjs';

/** Zdanie pod nagłówkiem: tekst lub { head, rest } – „rest” rozwija się po kliknięciu „Więcej”. */
export const leadHtml = (lead, cls = '') => {
  if (!lead) return '';
  if (typeof lead === 'string') return `<p class="lead${cls ? ' ' + cls : ''}">${lead}</p>`;
  return `<p class="lead${cls ? ' ' + cls : ''}">${lead.head}</p>${
    lead.rest ? `<details class="lead-more"><summary><span>Więcej</span>${icon('chevron')}</summary><p>${lead.rest}</p></details>` : ''
  }`;
};

/** Nagłówek sekcji: wyśrodkowany (domyślnie) albo do lewej. */
export const secHead = ({ eyebrow = '', title, lead = '', align = 'center', h = 2, dark = false, id = '' }) => `
<header class="sec-head sec-head--${align}${dark ? ' on-dark' : ''} reveal">
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
  <h${h} class="h2"${id ? ` id="${id}"` : ''}>${title}</h${h}>
  ${leadHtml(lead)}
</header>`;

/** Przycisk / link-przycisk. */
export const btn = (href, label, { kind = 'primary', size = '', ext = false, attrs = '', ico = '' } = {}) =>
  `<a class="btn btn--${kind}${size ? ' btn--' + size : ''}" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}${attrs ? ' ' + attrs : ''}>${ico ? icon(ico) : ''}<span>${label}</span></a>`;

export const linkArrow = (href, label, { ext = false, cls = '' } = {}) =>
  `<a class="link-arrow${cls ? ' ' + cls : ''}" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${label}</span>${icon('chevron')}</a>`;

/** „+” w rogu karty: otwiera pełny opis jako nakładkę na karcie (czysty HTML <details>, bez JS). */
export const moreBtn = (label, body) => `
<details class="more" name="more">
  <summary aria-label="Więcej: ${esc(label)}"><span class="more__icon" aria-hidden="true"></span></summary>
  <div class="more__panel">${body}</div>
</details>`;

/** Mały, dyskretny link „Opis ▾” rozwijający tekst pod spodem. */
export const readMore = (summary, body, cls = '') => `
<details class="readmore${cls ? ' ' + cls : ''}">
  <summary><span>${summary}</span>${icon('chevron')}</summary>
  <div class="readmore__body">${body}</div>
</details>`;

/** Akordeon (FAQ, parametry techniczne). */
export const acc = (title, body, { name = '', big = false } = {}) => `
<details class="acc${big ? ' acc--big' : ''}"${name ? ` name="${name}"` : ''}>
  <summary><span>${title}</span><span class="acc__plus" aria-hidden="true">${icon('plus')}</span></summary>
  <div class="acc__body">${body}</div>
</details>`;

/** Karuzela z przewijaniem (scroll-snap) i przyciskami. */
export const shelf = ({ label, items, cls = '' }) => `
<div class="shelf ${cls}" data-shelf>
  <div class="shelf__track" role="region" aria-label="${esc(label)}" tabindex="0">
    ${items.join('\n')}
  </div>
  <div class="shelf__ctrl container" aria-hidden="false">
    <button class="shelf__btn" type="button" data-prev aria-label="Poprzednie" disabled>${icon('chevron-left')}</button>
    <button class="shelf__btn" type="button" data-next aria-label="Następne">${icon('chevron')}</button>
  </div>
</div>`;

/** Film z YouTube ładowany dopiero po kliknięciu (youtube-nocookie) – bez śledzenia przy wejściu na stronę. */
export const videoFacade = (ctx, key, { cls = '' } = {}) => {
  const v = videos[key];
  return `
<figure class="video ${cls} reveal" data-video="${v.id}" data-title="${esc(v.title)}">
  <a class="video__poster" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">
    <span class="sr-only">Odtwórz film: ${esc(v.title)} (otwiera YouTube)</span>
    ${img(ctx, v.poster, { alt: '', sizes: '(min-width: 1000px) 960px, 92vw' })}
    <span class="video__play" aria-hidden="true">${icon('play')}</span>
    <span class="video__badge" aria-hidden="true">${Math.floor(v.seconds / 60)}:${String(v.seconds % 60).padStart(2, '0')}</span>
  </a>
  <figcaption class="video__cap">Film z YouTube – załaduje się po kliknięciu.</figcaption>
</figure>`;
};

/** Formularz wyceny (Formspree) – działa bez JS, z JS dostaje walidację i komunikaty inline. */
export const quoteForm = (ctx, { id, subject = 0, dark = false }) => {
  const f = (name) => `${id}-${name}`;
  const opts = formText.subjects
    .map((s, i) => `<option value="${esc(s)}"${i === subject ? ' selected' : ''}>${esc(s)}</option>`)
    .join('');
  return `
<form class="form${dark ? ' form--dark' : ''}" id="${id}" action="${site.formEndpoint}" method="POST" data-form data-phone="${site.phone}" data-email="${site.email}" data-subjects='${esc(JSON.stringify(formText.subjects))}'>
  <input type="hidden" name="_language" value="pl">
  <input type="hidden" name="_subject" value="Mega-Tech [PL] Inquiry">
  <div class="hp" aria-hidden="true"><label>Nie wypełniaj tego pola<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
  <div class="form__row">
    <div class="field">
      <label for="${f('name')}">Imię i nazwisko / Osoba kontaktowa <b aria-hidden="true">*</b></label>
      <input id="${f('name')}" name="name" type="text" autocomplete="name" required placeholder="Jan Kowalski">
    </div>
    <div class="field">
      <label for="${f('company')}">Nazwa firmy (opcjonalnie)</label>
      <input id="${f('company')}" name="company" type="text" autocomplete="organization" placeholder="Nazwa zakładu lub skupu palet">
    </div>
  </div>
  <div class="form__row">
    <div class="field">
      <label for="${f('email')}">Adres e-mail <b aria-hidden="true">*</b></label>
      <input id="${f('email')}" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="jan@firma.pl">
    </div>
    <div class="field">
      <label for="${f('phone')}">Telefon kontaktowy (opcjonalnie)</label>
      <input id="${f('phone')}" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+48 500 000 000">
    </div>
  </div>
  <div class="field">
    <label for="${f('subject')}">Temat zapytania</label>
    <div class="select"><select id="${f('subject')}" name="subject">${opts}</select>${icon('chevron', 'select__ico')}</div>
  </div>
  <div class="field">
    <label for="${f('message')}">Treść zapytania <b aria-hidden="true">*</b></label>
    <textarea id="${f('message')}" name="message" rows="4" required placeholder="Np. proszę o ofertę cenową i termin realizacji dla stanowiska UDRP-1 (DHP 800×600 mm)..."></textarea>
  </div>
  <div class="form__foot">
    <button class="btn btn--primary btn--lg" type="submit"><span>Wyślij zapytanie o wycenę</span></button>
    <p class="form__note">${formText.privacy}</p>
  </div>
  <p class="form__status" role="status" aria-live="polite" hidden></p>
</form>
<p class="form__alt">Pilne zapytanie? Zadzwoń bezpośrednio:
  <a href="tel:${site.phoneHref}">${site.phone}</a> <span aria-hidden="true">·</span> <a href="mailto:${site.email}">${site.email}</a></p>`;
};

/** Mapa ładowana po kliknięciu (zero zewnętrznych zapytań przy wejściu na stronę). */
export const mapFacade = (title) => `
<div class="map reveal" data-map="${mapsEmbed}" data-title="${esc(title)}">
  <a class="map__poster" href="${mapsLink}" target="_blank" rel="noopener noreferrer">
    <span class="map__grid" aria-hidden="true"></span>
    <span class="map__pin" aria-hidden="true">${icon('pin')}</span>
    <span class="map__label"><strong>${site.street}</strong>${site.zip} ${site.city}<em>Kliknij, aby załadować mapę</em></span>
  </a>
</div>`;

/** Schemat prasy hydraulicznej PPH-1 (zamiast placeholdera). */
export const pressSvg = (cls = '') => `
<svg class="press ${cls}" viewBox="0 0 400 300" role="img" aria-label="Prasa hydrauliczna PPH-1, schemat konstrukcyjny Mega-Tech" fill="none" stroke="#1d1d1f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <rect x="56" y="266" width="288" height="14" rx="3" fill="#e8e8ed"/>
  <rect x="82" y="58" width="28" height="208" fill="#f5f5f7"/>
  <rect x="290" y="58" width="28" height="208" fill="#f5f5f7"/>
  <rect x="68" y="40" width="264" height="30" rx="4" fill="#fff"/>
  <rect x="166" y="10" width="68" height="34" rx="4" fill="#fff"/>
  <circle cx="268" cy="24" r="13" fill="#fff"/><path d="M268 24l6-7" stroke-width="2.5"/>
  <rect x="192" y="70" width="16" height="94" fill="#4AA4C2"/>
  <rect x="156" y="164" width="88" height="18" rx="3" fill="#4AA4C2"/>
  <rect x="164" y="204" width="72" height="22" rx="2" fill="#e8e8ed"/>
  <rect x="124" y="226" width="152" height="40" rx="3" fill="#fff"/>
  <path d="M200 188v12m-6-6l6 8 6-8" stroke-width="2.5"/>
  <path d="M110 120h-22M110 150h-22M110 180h-22M290 120h22M290 150h22M290 180h22" stroke-width="2" opacity=".35"/>
</svg>`;
