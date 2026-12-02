import { esc, icon } from '../lib/h.mjs';
import { site } from '../data/site.mjs';
import { nav, footer as footerText } from '../data/content.mjs';
import { btn } from './parts.mjs';

export const header = (ctx) => {
  const link = (n, cls) =>
    `<a class="${cls}" href="${ctx.href(n.path)}"${ctx.page.id === n.id ? ' aria-current="page"' : ''}>${n.label}</a>`;
  return `
<a class="skip" href="#main">Przejdź do treści głównej</a>
<header class="nav" data-nav>
  <div class="nav__bar container container--wide">
    <a class="nav__logo" href="${ctx.href('')}" aria-label="Mega-Tech – strona główna">
      <img src="${ctx.asset('brand/mega-tech-logo.svg')}" alt="Mega-Tech" width="106" height="34">
    </a>
    <nav class="nav__links" aria-label="Główna nawigacja">${nav.map((n) => link(n, 'nav__link')).join('')}</nav>
    <div class="nav__actions">
      <a class="nav__phone" href="tel:${site.phoneHref}">${icon('phone')}<span>${site.phone}</span></a>
      ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę', { size: 'sm', attrs: 'data-nav-cta' })}
      <a class="nav__icon nav__call" href="tel:${site.phoneHref}" aria-label="Zadzwoń: ${site.phone}">${icon('phone')}</a>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Otwórz menu"><span></span><span></span></button>
    </div>
  </div>
  <div class="menu" id="menu" hidden>
    <nav class="menu__nav container" aria-label="Menu mobilne">
      <a class="menu__link" href="${ctx.href('')}"${ctx.page.id === 'home' ? ' aria-current="page"' : ''}>Start</a>
      ${nav.map((n) => link(n, 'menu__link')).join('')}
    </nav>
    <div class="menu__foot container">
      ${btn(ctx.href('udrp-1/') + '#quote', 'Zapytaj o wycenę UDRP-1', { size: 'lg' })}
      <a class="menu__contact" href="tel:${site.phoneHref}">${icon('phone')}${site.phone}</a>
      <a class="menu__contact" href="mailto:${site.email}">${icon('mail')}${site.email}</a>
      <p class="menu__hours">${icon('clock')}Godziny pracy: ${site.hours}</p>
    </div>
  </div>
</header>`;
};

export const footer = (ctx) => `
<footer class="footer">
  <div class="container container--wide">
    <div class="footer__grid">
      <div class="footer__brand">
        <a href="${ctx.href('')}" aria-label="Mega-Tech – strona główna"><img src="${ctx.asset('brand/mega-tech-logo.svg')}" alt="Mega-Tech" width="106" height="34" loading="lazy"></a>
        <p>${footerText.about}</p>
        <p class="badge">${icon('check')}<span>${footerText.badge}</span></p>
      </div>
      <nav class="footer__col" aria-label="Oferta i strony">
        <h2 class="footer__h">Oferta i strony</h2>
        <ul>
          <li><a href="${ctx.href('')}">Start</a></li>
          ${nav.map((n) => `<li><a href="${ctx.href(n.path)}">${n.label}</a></li>`).join('')}
          <li><a href="${site.youtube}" target="_blank" rel="noopener noreferrer">YouTube @megatech3332</a></li>
        </ul>
      </nav>
      <div class="footer__col">
        <h2 class="footer__h">Kontakt bezpośredni</h2>
        <ul>
          <li><a class="strong" href="tel:${site.phoneHref}">${site.phone}</a></li>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li>Godziny pracy: ${site.hours}</li>
          <li class="small">${footerText.contactNote}</li>
        </ul>
      </div>
      <div class="footer__col">
        <h2 class="footer__h">Dane rejestrowe</h2>
        <address>
          <strong>${site.legalName}</strong><br>
          ${site.street}<br>${site.zip} ${site.city}, ${site.country}<br>
          <span class="mono">NIP: ${site.nip}</span>
        </address>
      </div>
    </div>
    <div class="footer__legal">
      <p>&copy; ${site.founded}–${site.year} ${site.legalName}. Wszelkie prawa zastrzeżone.</p>
      <p>${site.zip} ${site.city} &bull; NIP: ${site.nip}</p>
    </div>
  </div>
</footer>`;

/** Pełny dokument HTML. */
export function layout(ctx, page, body) {
  const { site: s } = ctx;
  const abs = (p) => s.url + p;
  const ogImage = abs('assets/og-image.jpg');
  const jsonld = (page.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const title = esc(page.title);
  const desc = esc(page.description);
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
${s.preview ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#ffffff">
<meta name="color-scheme" content="light">
${s.preview ? '' : `<link rel="canonical" href="${abs(page.path)}">`}
<link rel="icon" href="${ctx.asset('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${ctx.asset('favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${ctx.asset('apple-touch-icon.png')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mega-Tech">
<meta property="og:locale" content="pl_PL">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${abs(page.path)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${ogImage}">
<link rel="preload" href="${ctx.asset('fonts/inter-var.woff2')}" as="font" type="font/woff2" crossorigin>
${typeof page.preload === 'function' ? page.preload(ctx) : ''}
<link rel="stylesheet" href="${ctx.asset('main.css')}?v=${ctx.v.css}">
<script>document.documentElement.classList.add('js')</script>
${jsonld}
</head>
<body class="page-${page.id}">
${header(ctx)}
<main id="main">
${body}
</main>
${footer(ctx)}
<script src="${ctx.asset('main.js')}?v=${ctx.v.js}" defer></script>
</body>
</html>
`;
}
