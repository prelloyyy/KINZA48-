import './index.css';
import { venue } from './config.js';
import { content } from './content.js';
import { menu } from './menu.js';

const root = document.querySelector('#root');
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));
const phone = escapeHTML(venue.phoneLink);
const interiorPhoto = `${import.meta.env.BASE_URL}images/cafe-interior.png`;
const foodPhoto = `${import.meta.env.BASE_URL}images/khinkali-dishes.png`;
const safeExternalURL = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
};
const slug = (value) => value.toLocaleLowerCase('ru').replace(/\s+/g, '-');
const pageTitle = `Кафе грузинской кухни в ${venue.city} — ресторан «${venue.name}»`;
const pageDescription = `«${venue.name}» — ${venue.kind.toLocaleLowerCase('ru')} в ${venue.city}. Меню, бронирование столов и банкетов. ${venue.streetAddress}. Звоните: ${venue.phone}.`;
const setMetaContent = (selector, value) => {
  document.querySelector(selector)?.setAttribute('content', value);
};

document.title = pageTitle;
setMetaContent('meta[name="description"]', pageDescription);
setMetaContent('meta[property="og:title"]', pageTitle);
setMetaContent('meta[property="og:description"]', pageDescription);
setMetaContent('meta[property="og:site_name"]', `${venue.name} — кафе-ресторан в ${venue.city}`);
setMetaContent('meta[name="twitter:title"]', pageTitle);
setMetaContent('meta[name="twitter:description"]', pageDescription);

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: venue.name,
  servesCuisine: ['Грузинская кухня', 'Кавказская кухня'],
  telephone: venue.phone,
  priceRange: venue.averageCheck,
  openingHours: `${venue.hours}; ${venue.openingTimeNote.toLocaleLowerCase('ru')}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: venue.streetAddress,
    addressLocality: venue.city,
    addressCountry: 'RU',
  },
};
const schemaElement = document.querySelector('script[type="application/ld+json"]');
if (schemaElement) schemaElement.textContent = JSON.stringify(restaurantSchema);

const icons = {
  arrowRight: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>',
  arrowDown: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-7-7 7 7 7-7"/></svg>',
  phone: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.9 2.6Z"/></svg>',
  pin: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  search: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/></svg>',
  star: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.4 7 .9-5.1 4.9 1.3 7L12 17.9l-6.2 3.3 1.2-7L2 9.3l7-.9L12 2Z" fill="currentColor"/></svg>',
};

const featureIcons = {
  fresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-7 8-16Z"/><path d="M4 21c2-5 6-8 12-11"/></svg>',
  comfort: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12V8a3 3 0 0 1 6 0v4M5 10h11a3 3 0 0 1 3 3v5H5v-8ZM3 18v3m17-3v3"/></svg>',
  celebration: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 4 1 2m6-4v3m7-1-2 2M4 13l3-2 2 3 3-2 2 3 3-2 3 3-4 6H7l-3-9Z"/></svg>',
  takeaway: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l-1 14H5L4 7Zm4 0a4 4 0 0 1 8 0m-9 6 3 3 6-6"/></svg>',
};

const externalLink = (url, label, testId, className = '') => {
  const safeURL = safeExternalURL(url);
  if (!safeURL) return '';
  return `<a class="${className}" href="${escapeHTML(safeURL)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(label)}" data-testid="${escapeHTML(testId)}">${icons.arrowRight}</a>`;
};

const appTemplate = `
  <a class="skip-link" href="#main">${escapeHTML(content.accessibility.skipLink)}</a>
  <header class="site-header">
    <div class="header-inner">
      <a href="#home" class="brand" aria-label="${escapeHTML(`${venue.name} — ${content.accessibility.brandHome}`)}" data-testid="link-brand">
        <span class="brand-mark" aria-hidden="true">${escapeHTML(venue.name.slice(0, 1))}</span>
        <span><b>${escapeHTML(venue.name)}</b><small>${escapeHTML(venue.city)} · ${escapeHTML(content.brandDescriptor)}</small></span>
      </a>
      <nav id="mobile-navigation" class="main-nav" aria-label="${escapeHTML(content.accessibility.navLabel)}">
        ${content.nav.map((link) => `<a href="${escapeHTML(link.href)}" data-testid="link-nav-${escapeHTML(link.href.slice(1))}">${escapeHTML(link.label)}</a>`).join('')}
        <button class="mobile-nav-call" type="button" data-action="open-reservation" aria-haspopup="dialog" data-testid="button-mobile-reserve">${escapeHTML(content.hero.reserve)} ${icons.arrowRight}</button>
      </nav>
      <button class="header-book" type="button" data-action="open-reservation" aria-haspopup="dialog" data-testid="button-header-reserve"><span>${escapeHTML(content.hero.reserve)}</span>${icons.phone}</button>
      <button class="burger" type="button" aria-label="${escapeHTML(content.accessibility.openMenu)}" aria-expanded="false" aria-controls="mobile-navigation" data-testid="button-mobile-menu">
        <span class="burger-lines" aria-hidden="true"></span>
      </button>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-pattern" aria-hidden="true">◉</div>
      <div class="hero-content">
        <p class="eyebrow light"><span></span> ${escapeHTML(content.hero.eyebrow)} · ${escapeHTML(venue.city)}</p>
        <h1 id="hero-title">${escapeHTML(content.hero.titleFirst)}<br>${escapeHTML(content.hero.titleSecond)} <em>${escapeHTML(venue.name)}</em></h1>
        <p class="hero-copy">${escapeHTML(content.hero.copy)}</p>
        <div class="hero-actions">
          <button class="button button-gold reservation-trigger" type="button" data-action="open-reservation" aria-haspopup="dialog" data-testid="button-hero-reserve">${escapeHTML(content.hero.reserve)} ${icons.arrowRight}</button>
          <a class="button button-ghost" href="#menu" data-testid="link-hero-menu">${escapeHTML(content.hero.viewMenu)} ${icons.arrowDown}</a>
        </div>
        <div class="hero-note"><span class="ornament">·</span><span>${escapeHTML(content.hero.note)}</span></div>
      </div>
      <div class="hero-art">
        <img class="hero-photo" src="${escapeHTML(interiorPhoto)}" alt="${escapeHTML(content.hero.imageAlt)}" fetchpriority="high" decoding="async">
        <div class="art-caption"><span>${escapeHTML(venue.name)} · ${escapeHTML(venue.city)}</span><span>Интерьер</span></div>
      </div>
      <div class="hero-bottom"><span>${escapeHTML(content.hero.bottomNote)}</span><span>${escapeHTML(content.hero.scrollHint)} ${icons.arrowDown}</span></div>
    </section>
    <section class="intro section-wrap reveal" id="about" aria-labelledby="about-title">
      <div class="intro-side"><span class="vertical-label">${escapeHTML(content.about.sideLabel)}</span><div class="intro-seal">${escapeHTML(venue.name.slice(0, 1))}<span>·</span></div></div>
      <div class="intro-copy">
        <p class="eyebrow">${escapeHTML(content.about.eyebrow)}</p>
        <h2 id="about-title">${escapeHTML(content.about.titleFirst)}<br><em>${escapeHTML(content.about.titleSecond)}</em></h2>
        <p class="body-lead">${escapeHTML(content.about.copy)}</p>
        <a href="#contacts" class="text-link" data-testid="link-about-contacts">${escapeHTML(content.about.link)} ${icons.arrowRight}</a>
      </div>
      <div class="intro-aside"><div class="quote-mark">“</div><p>${escapeHTML(content.about.aside)}</p><span>${escapeHTML(content.about.asideSignoff)}</span></div>
    </section>
    <section class="qualities reveal" aria-label="${escapeHTML(content.features.map((feature) => feature.title).join(', '))}">
      ${content.features.map((feature, index) => `<div class="quality"><span class="quality-no">${String(index + 1).padStart(2, '0')}</span><span class="quality-icon">${featureIcons[feature.icon]}</span><h3>${escapeHTML(feature.title)}</h3><p>${escapeHTML(feature.text)}</p></div>`).join('')}
    </section>
    <section class="gallery-section section-wrap reveal" id="gallery" aria-labelledby="gallery-title">
      <div class="gallery-heading">
        <div><p class="eyebrow">${escapeHTML(content.gallery.eyebrow)}</p><h2 id="gallery-title">${escapeHTML(content.gallery.title)}</h2></div>
        <p class="gallery-copy">${escapeHTML(content.gallery.copy)}</p>
      </div>
      <div class="gallery-grid">
        ${content.gallery.photos.map((photo) => `<figure class="gallery-item"><img src="${escapeHTML(`${import.meta.env.BASE_URL}images/gallery/${photo.file}`)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async"></figure>`).join('')}
      </div>
    </section>
    <section class="menu-section" id="menu" aria-labelledby="menu-title">
      <div class="menu-heading section-wrap"><div><p class="eyebrow">${escapeHTML(content.menu.eyebrow)}</p><h2 id="menu-title">${escapeHTML(content.menu.title)} <em>«${escapeHTML(venue.name)}»</em></h2></div>
        <div class="menu-aside"><span>${escapeHTML(content.menu.aside)}</span><span>${escapeHTML(content.menu.averageCheckLabel)} <b>${escapeHTML(venue.averageCheck)}</b></span></div>
      </div>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-content" data-testid="button-menu-toggle">
        <span>${escapeHTML(content.menu.openLabel)}</span>${icons.arrowDown}
      </button>
      <div class="menu-content" id="menu-content" hidden>
        <div class="menu-controls">
          <div class="category-list" role="group" aria-label="${escapeHTML(content.menu.categoryLabel)}" data-testid="group-menu-categories"></div>
          <label class="search-box">${icons.search}<span class="sr-only">${escapeHTML(content.menu.searchLabel)}</span><input type="search" placeholder="${escapeHTML(content.menu.searchPlaceholder)}" data-testid="input-menu-search"><kbd>/</kbd></label>
        </div>
        <div class="menu-results-bar"><span data-testid="text-menu-count"></span><span>${escapeHTML(content.menu.portionNote)}</span></div>
        <div class="dish-grid" aria-live="polite" data-testid="list-menu-dishes"></div>
        <div class="empty-menu" role="status" hidden><span class="empty-menu-icon">${icons.search}</span><h3>${escapeHTML(content.menu.emptyTitle)}</h3><p>${escapeHTML(content.menu.emptyCopy)}</p><button class="text-link" type="button" data-testid="button-reset-menu">${escapeHTML(content.menu.reset)} ${icons.arrowRight}</button></div>
        <p class="menu-footnote">${escapeHTML(content.menu.footnote)} <a href="${phone}">${escapeHTML(venue.phone)}</a></p>
      </div>
    </section>
    <section class="banquet-section reveal" id="banquets" aria-labelledby="banquet-title">
      <div class="banquet-ornament" aria-hidden="true">◉</div>
      <div class="banquet-inner section-wrap">
        <div class="banquet-copy"><p class="eyebrow light">${escapeHTML(content.banquet.eyebrow)}</p>
          <h2 id="banquet-title">${escapeHTML(content.banquet.titleFirst)}<br>${escapeHTML(content.banquet.titleSecond)} <em>${escapeHTML(content.banquet.titleAccent)}</em></h2>
          <p>${escapeHTML(content.banquet.copy)}</p><a class="button button-gold" href="${phone}" data-testid="link-banquet-call">${escapeHTML(content.banquet.call)} ${icons.phone}</a>
        </div>
        <div class="banquet-art">
          <img class="banquet-photo" src="${escapeHTML(foodPhoto)}" alt="${escapeHTML(content.banquet.imageAlt)}" loading="lazy" decoding="async">
        </div>
      </div>
    </section>
    <section class="reviews section-wrap reveal" aria-labelledby="reviews-title">
      <div class="reviews-heading"><div><p class="eyebrow">${escapeHTML(content.reviews.eyebrow)}</p><h2 id="reviews-title">${escapeHTML(content.reviews.titleFirst)}<br><em>${escapeHTML(content.reviews.titleSecond)}</em></h2></div>
        <a href="${escapeHTML(venue.yandexMaps)}" target="_blank" rel="noopener noreferrer" class="rating-badge" data-testid="link-yandex-rating">
          <span class="rating-star">${icons.star}</span><span><b>${escapeHTML(venue.yandexRating)}</b><small>${escapeHTML(content.reviews.ratingSource)}<br>${escapeHTML(venue.ratingCount)}</small></span>${icons.arrowRight}
        </a>
      </div>
      <div class="review-list">${content.reviews.items.map((review, index) => `<article class="review-card" data-testid="card-review-${index + 1}"><span class="review-index">${String(index + 1).padStart(2, '0')} / ${escapeHTML(review.topic)}</span><div class="review-topic">${escapeHTML(review.label)}</div><p>${escapeHTML(review.text)}</p><span class="review-sign">${escapeHTML(content.reviews.signature)}</span></article>`).join('')}</div>
      <p class="review-disclaimer">${escapeHTML(content.reviews.disclaimer)}</p>
    </section>
    <section class="contact-section reveal" id="contacts" aria-labelledby="contacts-title">
      <div class="contact-inner section-wrap">
        <div class="contact-details"><p class="eyebrow">${escapeHTML(content.contacts.eyebrow)}</p><h2 id="contacts-title">${escapeHTML(content.contacts.titleFirst)}<br><em>${escapeHTML(content.contacts.titleSecond)}</em></h2>
          <div class="contact-row"><span class="contact-icon">${icons.pin}</span><div><small>${escapeHTML(content.contacts.addressLabel)}</small><b>${escapeHTML(venue.address)}</b></div></div>
          <a class="contact-row" href="${phone}" data-testid="link-contact-phone"><span class="contact-icon">${icons.phone}</span><div><small>${escapeHTML(content.contacts.phoneLabel)}</small><b>${escapeHTML(venue.phone)}</b></div></a>
          <div class="contact-row"><span class="contact-icon">${icons.clock}</span><div><small>${escapeHTML(content.contacts.hoursLabel)}</small><b>${escapeHTML(venue.hours)}</b><small class="opening-placeholder">${escapeHTML(venue.openingTimeNote)}</small></div></div>
          <div class="contact-facts"><span>${escapeHTML(content.contacts.averageCheckLabel)} <b>${escapeHTML(venue.averageCheck)}</b></span><span>${escapeHTML(content.contacts.dogFriendly)}</span><span>${escapeHTML(content.contacts.delivery)}</span></div>
          <a class="button button-dark" href="${escapeHTML(venue.yandexMaps)}" target="_blank" rel="noopener noreferrer" data-testid="link-route">${escapeHTML(content.contacts.route)} ${icons.arrowRight}</a>
        </div>
        <div class="map-panel"><div class="map-label"><span>${escapeHTML(content.contacts.mapRegion)}</span><span>${escapeHTML(content.contacts.mapStreet)}</span></div>
          <iframe title="${escapeHTML(content.contacts.mapTitle)}" src="https://yandex.ru/map-widget/v1/?text=%D0%9B%D0%B8%D0%BF%D0%B5%D1%86%D0%BA%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A4%D1%80%D1%83%D0%BD%D0%B7%D0%B5%2C%2043&z=16" loading="lazy" referrerpolicy="no-referrer-when-downgrade" data-testid="map-yandex"></iframe>
          <div class="map-address"><span class="map-pin">${icons.pin}</span><div><b>«${escapeHTML(venue.name)}»</b><small>${escapeHTML(venue.address)}</small></div>${externalLink(venue.yandexMaps, content.contacts.openMap, 'link-map-route')}</div>
        </div>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="footer-inner"><a href="#home" class="footer-brand" data-testid="link-footer-brand">${escapeHTML(venue.name)}<span>${escapeHTML(content.footer.descriptor)} · ${escapeHTML(venue.city.toLocaleUpperCase('ru'))}</span></a>
      <p>${escapeHTML(content.footer.tagline)}</p>
      <a class="footer-phone" href="${phone}" data-testid="link-footer-phone">${escapeHTML(venue.phone)} ${icons.arrowRight}</a>
      <small class="copyright">© ${new Date().getFullYear()} «${escapeHTML(venue.name)}»</small>
    </div>
  </footer>
  <dialog class="reservation-dialog" aria-labelledby="reservation-title" data-testid="dialog-reservation">
    <div class="reservation-dialog-inner">
      <button class="reservation-close" type="button" aria-label="${escapeHTML(content.accessibility.closeDialog)}" data-action="close-reservation">×</button>
      <p class="eyebrow">${escapeHTML(content.reservation.eyebrow)}</p>
      <h2 id="reservation-title">${escapeHTML(content.reservation.title)}</h2>
      <p class="reservation-copy">${escapeHTML(content.reservation.copy)}</p>
      <span class="reservation-phone-label">${escapeHTML(content.reservation.phoneLabel)}</span>
      <a class="reservation-phone" href="${phone}" data-testid="link-reservation-phone">${escapeHTML(venue.phone)}</a>
      <a class="button button-gold reservation-call" href="${phone}" data-testid="link-reservation-call">${escapeHTML(content.reservation.call)} ${icons.phone}</a>
    </div>
  </dialog>
  <a class="mobile-call" href="${phone}" data-testid="link-mobile-call">${icons.phone} Позвонить</a>
`;

root.innerHTML = appTemplate;

const burger = document.querySelector('.burger');
const nav = document.querySelector('#mobile-navigation');
const menuToggle = document.querySelector('[data-testid="button-menu-toggle"]');
const menuContent = document.querySelector('#menu-content');
const reservationDialog = document.querySelector('[data-testid="dialog-reservation"]');
const searchInput = document.querySelector('[data-testid="input-menu-search"]');
const categoryList = document.querySelector('[data-testid="group-menu-categories"]');
const dishList = document.querySelector('[data-testid="list-menu-dishes"]');
const emptyState = document.querySelector('.empty-menu');
const menuCount = document.querySelector('[data-testid="text-menu-count"]');
let selectedCategory = content.menu.allCategories;
let searchTerm = '';

const categories = [content.menu.allCategories, ...menu.map((group) => group.name)];
categoryList.innerHTML = categories.map((name) => `
  <button type="button" class="category-chip${name === selectedCategory ? ' active' : ''}" aria-pressed="${name === selectedCategory}" data-category="${escapeHTML(name)}" data-testid="button-category-${escapeHTML(slug(name))}">${escapeHTML(name)}</button>
`).join('');

const renderMenu = () => {
  const items = menu.flatMap((group) => group.items.map((item, index) => ({
    ...item,
    category: group.name,
    key: `${group.name}-${index}`,
  }))).filter((item) => {
    const categoryMatches = selectedCategory === content.menu.allCategories || item.category === selectedCategory;
    return categoryMatches && item.name.toLocaleLowerCase('ru').includes(searchTerm.trim().toLocaleLowerCase('ru'));
  });

  menuCount.textContent = `${content.menu.countLabel} ${items.length}`;
  dishList.innerHTML = items.map((item) => `
    <article class="dish-card" data-testid="card-dish-${escapeHTML(slug(item.key))}">
      <div class="dish-top"><span>${escapeHTML(item.category)}</span><span class="dish-spark" aria-hidden="true">·</span></div>
      <h3>${escapeHTML(item.name)}</h3>
      ${item.description ? `<p class="dish-description">${escapeHTML(item.description)}</p>` : ''}
      <div class="dish-meta"><span>${escapeHTML(item.weight)}</span><b>${Number(item.price).toLocaleString('ru-RU')} ₽</b></div>
    </article>
  `).join('');
  dishList.hidden = items.length === 0;
  emptyState.hidden = items.length > 0;

  categoryList.querySelectorAll('.category-chip').forEach((button) => {
    const active = button.dataset.category === selectedCategory;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
};

renderMenu();

const setMenuOpen = (open) => {
  menuContent.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('span').textContent = open ? content.menu.closeLabel : content.menu.openLabel;
};

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuContent.hidden);
});

document.querySelectorAll('a[href="#menu"]').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(true));
});

document.querySelectorAll('[data-action="open-reservation"]').forEach((button) => {
  button.addEventListener('click', () => reservationDialog.showModal());
});

reservationDialog.querySelector('[data-action="close-reservation"]').addEventListener('click', () => {
  reservationDialog.close();
});

reservationDialog.addEventListener('click', (event) => {
  if (event.target === reservationDialog) reservationDialog.close();
});

burger.addEventListener('click', () => {
  const isOpen = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!isOpen));
  burger.setAttribute('aria-label', isOpen ? content.accessibility.openMenu : content.accessibility.closeMenu);
  burger.classList.toggle('is-open', !isOpen);
  nav.classList.toggle('is-open', !isOpen);
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a, [data-action="open-reservation"]')) {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', content.accessibility.openMenu);
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
  }
});

categoryList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderMenu();
});

searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value;
  renderMenu();
});

document.querySelector('[data-testid="button-reset-menu"]').addEventListener('click', () => {
  selectedCategory = content.menu.allCategories;
  searchTerm = '';
  searchInput.value = '';
  renderMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', content.accessibility.openMenu);
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.focus();
  }
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
    event.preventDefault();
    setMenuOpen(true);
    searchInput.focus();
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}