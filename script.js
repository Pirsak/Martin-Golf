/* Web Martina Konečného – doplnění údajů z site-config.js, odhalení sekcí, mobilní lišta. */
(function () {
  'use strict';
  var C = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var kc = function (n) { return Number(n).toLocaleString('cs-CZ') + ' Kč'; };
  var esc = function (t) { var d = document.createElement('div'); d.textContent = String(t); return d.innerHTML; };

  /* ---------- Údaje od Martina ---------- */
  // Věty důvěry pod tlačítky: jen to, co je potvrzené.
  var trust = ['Lekce i pro úplné začátečníky'];
  if (C.platbaNaMiste === true) trust.push('platíte až na místě');
  if (C.garancePrvniLekce === true) trust.push('garance první lekce');
  $$('[data-trust]').forEach(function (el) { el.textContent = trust.join(' · '); });

  // Ceny
  var delka = C.delkaLekceMinut ? C.delkaLekceMinut + ' min' : '';
  if (C.cenaPrvniLekce) {
    var p1 = $('[data-price="first"]'); p1.textContent = kc(C.cenaPrvniLekce); p1.classList.add('has-amount');
  }
  $('[data-note="first"]').textContent = delka ? 'za lekci · ' + delka : (C.cenaPrvniLekce ? 'za lekci' : '');
  if (C.cenaBalicku) {
    // Balíček je potvrzený: dvě karty, balíček doporučený.
    $('#offer-package').hidden = false;
    $('#offer-more').hidden = true;
    $('#offers').classList.add('two');
    $('#offer-title').textContent = 'Vyberte si, jak začít';
    var single = $('#offer-single-cta'); single.classList.add('cta-ghost'); single.textContent = 'Chci jednu lekci';
    var p2 = $('[data-price="package"]'); p2.textContent = kc(C.cenaBalicku); p2.classList.add('has-amount');
    var note = [];
    if (C.pocetLekciVBalicku) {
      note.push(C.pocetLekciVBalicku + ' lekcí · ' + kc(Math.round(C.cenaBalicku / C.pocetLekciVBalicku)) + ' za lekci');
      var save = C.cenaPrvniLekce ? C.cenaPrvniLekce * C.pocetLekciVBalicku - C.cenaBalicku : 0;
      if (save > 0) note.push('<b>ušetříte ' + esc(kc(save)) + '</b>');
    }
    $('[data-note="package"]').innerHTML = note.map(function (n) { return n.indexOf('<b>') === 0 ? n : esc(n); }).join(' · ');
  }
  if (C.cenaPrvniLekce || delka) {
    var parts = [];
    if (C.cenaPrvniLekce) parts.push(kc(C.cenaPrvniLekce) + ' za lekci.');
    if (C.cenaBalicku) parts.push('Balíček' + (C.pocetLekciVBalicku ? ' ' + C.pocetLekciVBalicku + ' lekcí' : '') + ' stojí ' + kc(C.cenaBalicku) + '.');
    else parts.push('Když budete chtít chodit pravidelně, domluvíme výhodnější balíček.');
    if (delka) $('[data-faq="price-q"]').textContent = 'Kolik lekce stojí a jak dlouho trvá?';
    if (delka) parts.push('Lekce trvá ' + delka + '.');
    $('[data-faq="price"]').innerHTML = esc(parts.join(' ')) + ' <a href="#domluvit-lekci">Domluvit lekci</a>';
  }

  // Garance
  if (C.garancePrvniLekce === true) { $('#garance').hidden = false; $('#faq-guar').hidden = false; }

  // Recenze
  var reviews = Array.isArray(C.recenze) ? C.recenze.filter(function (r) { return r && r.text && r.jmeno; }) : [];
  if (reviews.length) {
    $('#reviews-list').innerHTML = reviews.slice(0, 6).map(function (r) {
      var stars = r.hvezdy ? '<span class="stars" aria-label="' + r.hvezdy + ' z 5 hvězd">' + '★★★★★'.slice(0, r.hvezdy) + '</span>' : '';
      return '<figure class="rev reveal">' + stars + '<blockquote>' + esc(r.text) + '</blockquote><figcaption><b>' + esc(r.jmeno) + '</b>' + (r.kontext ? ' · ' + esc(r.kontext) : '') + '</figcaption></figure>';
    }).join('');
    $('#zaci').hidden = false;
  }
  if (C.googleHodnoceni && C.googleHodnoceni.prumer) {
    var g = C.googleHodnoceni, tag = $('#reviews-rating');
    var txt = '★ ' + String(g.prumer).replace('.', ',') + ' na Google' + (g.pocet ? ' · ' + g.pocet + ' hodnocení' : '');
    tag.innerHTML = g.odkaz ? '<a href="' + esc(g.odkaz) + '" rel="noopener" target="_blank">' + esc(txt) + '</a>' : esc(txt);
    tag.hidden = false;
  }
  if (C.ico) $('#foot-ico').textContent = ' · IČO ' + C.ico;

  /* ---------- Vybraná varianta → sekce Domluvit lekci ---------- */
  var chosen = $('#chosen'), chosenName = $('#chosen-name');
  $$('[data-variant]').forEach(function (a) {
    a.addEventListener('click', function () { chosenName.textContent = a.getAttribute('data-variant'); chosen.hidden = false; });
  });
  var book = $('#domluvit-lekci');
  $$('a[href="#domluvit-lekci"]').forEach(function (a) {
    a.addEventListener('click', function () {
      setTimeout(function () { book.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
    });
  });

  /* ---------- Jemné odhalení při scrollu ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Mobilní lišta s telefonem ---------- */
  var bar = $('#mobile-cta'), heroCta = $('.hero .cta');
  if (bar && heroCta && 'IntersectionObserver' in window) {
    var mq = matchMedia('(max-width: 680px)');
    var heroVis = true, bookVis = false;
    var upd = function () {
      var show = mq.matches && !heroVis && !bookVis;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', String(!show));
      bar.querySelector('a').tabIndex = show ? 0 : -1;
      document.body.classList.toggle('has-mobile-cta', mq.matches);
    };
    new IntersectionObserver(function (e) { heroVis = e[0].isIntersecting; upd(); }).observe(heroCta);
    new IntersectionObserver(function (e) { bookVis = e[0].isIntersecting; upd(); }, { threshold: 0.05 }).observe(book);
    if (mq.addEventListener) mq.addEventListener('change', upd);
    upd();
  }
})();
