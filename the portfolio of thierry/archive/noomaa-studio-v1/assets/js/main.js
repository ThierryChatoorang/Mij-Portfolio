/* ============================================
   NooMaa® — interactions
   ============================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  function $(selector, context) { return (context || document).querySelector(selector); }
  function $$(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    var toggle = $('#theme-toggle');
    var meta = $('meta[name="theme-color"]');
    if (!toggle) return;

    function apply(theme) {
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem('nm-theme', theme); } catch (e) {}
      var isLight = theme === 'light';
      toggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      if (meta) meta.setAttribute('content', isLight ? '#f4f0e8' : '#0b0b0d');
    }

    apply(root.getAttribute('data-theme') || 'dark');

    toggle.addEventListener('click', function () {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Intro loader ---------- */
  function initLoader() {
    var loader = $('#loader');
    var skip = root.classList.contains('intro-skip') || reduceMotion;

    function reveal() {
      root.classList.remove('is-loading');
      root.classList.add('is-ready');
    }

    if (!loader) { reveal(); return; }

    if (skip) {
      loader.remove();
      reveal();
      return;
    }

    var count = $('[data-count]', loader);
    var bar = $('[data-bar]', loader);
    var finished = false;
    var duration = 1100;
    var start = performance.now();

    function finish() {
      if (finished) return;
      finished = true;
      loader.classList.add('is-done');
      reveal();
      window.setTimeout(function () { loader.remove(); }, 1000);
    }

    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      if (count) count.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (bar) bar.style.transform = 'scaleX(' + eased + ')';
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 120);
      }
    }

    requestAnimationFrame(tick);
    window.setTimeout(finish, 2800);
  }

  /* ---------- Header, progress, nav state ---------- */
  function initScrollUI() {
    var header = $('#header');
    var bar = $('#progress-bar');
    var ticking = false;

    function update() {
      var y = window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    var links = $$('.nav a[data-nav]');
    var map = {};
    links.forEach(function (link) { map[link.getAttribute('data-nav')] = link; });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.remove('is-active');
            link.removeAttribute('aria-current');
          });
          var link = map[entry.target.id];
          if (link) {
            link.classList.add('is-active');
            link.setAttribute('aria-current', 'true');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      ['work', 'studio', 'contact'].forEach(function (id) {
        var section = document.getElementById(id);
        if (section) observer.observe(section);
      });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Project filters ---------- */
  function initFilters() {
    var buttons = $$('.filter');
    var projects = $$('.work-grid .project');
    if (!buttons.length || !projects.length) return;

    var states = new Map();
    projects.forEach(function (project) { states.set(project, true); });

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');

        buttons.forEach(function (btn) {
          var active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        // Cancel any in-flight show/hide animations so rapid clicks stay in sync.
        projects.forEach(function (project) {
          if (typeof project.getAnimations === 'function') {
            project.getAnimations().forEach(function (anim) { anim.cancel(); });
          }
        });

        projects.forEach(function (project, index) {
          var categories = (project.getAttribute('data-categories') || '').split(' ');
          var show = filter === 'all' || categories.indexOf(filter) !== -1;
          if (show === states.get(project)) return;
          states.set(project, show);

          if (show) {
            project.hidden = false;
            project.classList.add('is-visible');
            if (!reduceMotion) {
              var inAnim = project.animate([
                { opacity: 0, transform: 'translateY(24px) scale(0.985)' },
                { opacity: 1, transform: 'translateY(0) scale(1)' }
              ], {
                duration: 700,
                delay: Math.min(index * 45, 180),
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
              });
              inAnim.onfinish = function () { inAnim.cancel(); };
            }
          } else {
            if (reduceMotion) { project.hidden = true; return; }
            var outAnim = project.animate([
              { opacity: 1 },
              { opacity: 0, transform: 'scale(0.985)' }
            ], { duration: 220, easing: 'ease' });
            outAnim.onfinish = function () {
              project.hidden = true;
              outAnim.cancel();
            };
          }
        });
      });
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var burger = $('#burger');
    var menu = $('#menu');
    if (!burger || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      menu.inert = !open;
    }

    burger.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });

    $$('a', menu).forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        burger.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 901px)');
    if (desktop.addEventListener) {
      desktop.addEventListener('change', function (event) {
        if (event.matches) setOpen(false);
      });
    }
  }

  /* ---------- Clock + year ---------- */
  function initTime() {
    var clocks = $$('[data-clock]');
    var years = $$('[data-year]');

    years.forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    if (!clocks.length) return;

    var formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    function tick() {
      var time = formatter.format(new Date());
      clocks.forEach(function (el) { el.textContent = time; });
    }

    tick();
    window.setInterval(tick, 20000);
  }

  /* ---------- Custom cursor ---------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;

    var dot = $('.cursor');
    var ring = $('.cursor-follower');
    if (!dot || !ring) return;

    var label = $('.cursor__label', ring);
    var mx = window.innerWidth / 2;
    var my = window.innerHeight / 2;
    var rx = mx;
    var ry = my;
    var targetSelector = 'a, button, [data-cursor], input, textarea';
    var activeTarget = null;

    document.body.classList.add('has-cursor');

    function render() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    window.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse') return;
      mx = event.clientX;
      my = event.clientY;
      dot.classList.remove('is-out');
      ring.classList.remove('is-out');
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      dot.classList.add('is-out');
      ring.classList.add('is-out');
    });
    document.addEventListener('mouseenter', function () {
      dot.classList.remove('is-out');
      ring.classList.remove('is-out');
    });

    document.addEventListener('pointerover', function (event) {
      if (event.pointerType !== 'mouse') return;
      var target = event.target.closest ? event.target.closest(targetSelector) : null;
      if (!target) return;
      activeTarget = target;
      dot.classList.add('is-active');
      ring.classList.add('is-active');
      var text = target.getAttribute('data-cursor') || '';
      if (label) label.textContent = text;
      ring.classList.toggle('has-label', text !== '');
    });

    document.addEventListener('pointerout', function (event) {
      if (event.pointerType !== 'mouse') return;
      var target = event.target.closest ? event.target.closest(targetSelector) : null;
      if (!target || target !== activeTarget) return;
      var to = event.relatedTarget;
      if (to && to.closest && to.closest(targetSelector)) return;
      activeTarget = null;
      dot.classList.remove('is-active');
      ring.classList.remove('is-active', 'has-label');
      if (label) label.textContent = '';
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnets() {
    if (!finePointer || reduceMotion) return;

    $$('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (event) {
        if (event.pointerType !== 'mouse') return;
        var rect = el.getBoundingClientRect();
        var x = event.clientX - rect.left - rect.width / 2;
        var y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = 'translate(' + (x * 0.22) + 'px,' + (y * 0.28) + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Cover parallax ---------- */
  function initParallax() {
    if (!finePointer || reduceMotion) return;

    $$('.project').forEach(function (project) {
      var cover = $('.cover', project);
      if (!cover) return;

      project.addEventListener('pointermove', function (event) {
        if (event.pointerType !== 'mouse') return;
        var rect = cover.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        cover.style.setProperty('--px', (x * 12).toFixed(2) + 'px');
        cover.style.setProperty('--py', (y * 12).toFixed(2) + 'px');
      });

      project.addEventListener('pointerleave', function () {
        cover.style.setProperty('--px', '0px');
        cover.style.setProperty('--py', '0px');
      });
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    initLoader();
    initTheme();
    initScrollUI();
    initReveal();
    initFilters();
    initMenu();
    initTime();
    initCursor();
    initMagnets();
    initParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* Safety net: never leave the site hidden */
  window.setTimeout(function () {
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
    var loader = $('#loader');
    if (loader) loader.remove();
  }, 4000);
})();
