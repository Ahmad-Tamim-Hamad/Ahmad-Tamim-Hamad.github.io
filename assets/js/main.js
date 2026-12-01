/* Ahmad Tamim Hamad — portfolio scripts
   Three small jobs: the light/dark button, highlighting the current
   section in the menu, and keeping the footer year up to date. */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Light / dark mode ---------- */

  var toggle = document.getElementById('theme-toggle');
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function currentTheme() {
    var chosen = root.getAttribute('data-theme');
    if (chosen === 'light' || chosen === 'dark') return chosen;
    return systemDark && systemDark.matches ? 'dark' : 'light';
  }

  function updateToggle() {
    if (!toggle) return;
    var dark = currentTheme() === 'dark';
    toggle.textContent = dark ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private browsing: the choice lasts for this visit only */ }
      updateToggle();
    });
  }
  if (systemDark && systemDark.addEventListener) {
    systemDark.addEventListener('change', updateToggle);
  }
  updateToggle();

  /* ---------- Highlight the section being read ---------- */

  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);

  function setCurrent(id) {
    links.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-current', match);
      if (match) { link.setAttribute('aria-current', 'true'); } else { link.removeAttribute('aria-current'); }
    });
  }

  function pickCurrent() {
    if (!sections.length) return;
    var line = window.innerHeight * 0.3;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    /* At the very bottom of the page, the last section is the current one */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    setCurrent(current.id);
  }

  var waiting = false;
  window.addEventListener('scroll', function () {
    if (waiting) return;
    waiting = true;
    window.requestAnimationFrame(function () { pickCurrent(); waiting = false; });
  }, { passive: true });
  window.addEventListener('resize', pickCurrent);
  pickCurrent();

  /* ---------- Footer year ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
