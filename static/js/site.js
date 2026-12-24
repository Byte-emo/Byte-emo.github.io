(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  var themeCheckbox = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeCheckbox) {
      themeCheckbox.checked = theme === 'dark';
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeCheckbox) {
    themeCheckbox.addEventListener('change', function () {
      var next = this.checked ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  /* ---------- Hero typed line ---------- */
  function initTypeline() {
    var line = document.querySelector('.hero-typeline[data-typeline]');
    if (!line) return;

    var phrases = (line.getAttribute('data-typeline') || '')
      .split('|')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    if (!phrases.length) return;

    var longest = phrases.reduce(function (a, b) {
      return b.length > a.length ? b : a;
    });
    var sizer = line.querySelector('.hero-typeline-sizer');
    var out = line.querySelector('.hero-typeline-text');
    if (sizer) sizer.textContent = longest + '\u00a0';
    if (!out) return;

    var reduceMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      out.textContent = phrases[0];
      return;
    }

    var p = 0;
    var i = 0;
    var deleting = false;

    (function tick() {
      var s = phrases[p];
      i += deleting ? -1 : 1;
      out.textContent = s.slice(0, i);
      var wait = deleting ? 20 : 42;
      if (!deleting && i === s.length) {
        deleting = true;
        wait = 2300;
      } else if (deleting && i === 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
        wait = 380;
      }
      window.setTimeout(tick, wait);
    })();
  }

  /* ---------- Notes carousel ---------- */
  function initNotesCarousel() {
    var viewport = document.querySelector('[data-notes-carousel]');
    if (!viewport) return;

    var track = viewport.querySelector('.notes-track');
    var cards = track ? Array.prototype.slice.call(track.querySelectorAll('.note-card')) : [];
    if (!cards.length) return;

    var prevBtn = document.querySelector('[data-carousel-prev]');
    var nextBtn = document.querySelector('[data-carousel-next]');
    var toggleBtn = document.querySelector('[data-carousel-toggle]');
    var positionEl = document.querySelector('[data-carousel-position]');
    var count = cards.length;
    var current = 0;
    var playing = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var timer = null;
    var hoverPaused = false;
    var visible = true;

    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function stepSize() {
      var first = cards[0];
      var second = cards[1];
      if (!second) return first.getBoundingClientRect().width;
      return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    }

    function updatePosition() {
      var step = stepSize();
      if (!step) return;
      var idx = Math.round(viewport.scrollLeft / step);
      idx = Math.max(0, Math.min(count - 1, idx));
      current = idx;
      if (positionEl) {
        positionEl.textContent = pad(idx + 1) + ' / ' + pad(count);
      }
    }

    function goTo(index, smooth) {
      var step = stepSize();
      if (!step) return;
      if (index < 0) index = count - 1;
      if (index >= count) index = 0;
      current = index;
      viewport.scrollTo({
        left: index * step,
        behavior: smooth === false ? 'auto' : 'smooth'
      });
      if (positionEl) {
        positionEl.textContent = pad(index + 1) + ' / ' + pad(count);
      }
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function startTimer() {
      stopTimer();
      if (!playing || hoverPaused || !visible) return;
      timer = window.setInterval(function () {
        next();
      }, 3600);
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function syncToggle() {
      if (!toggleBtn) return;
      toggleBtn.textContent = playing ? '暂停轮播' : '继续轮播';
      toggleBtn.setAttribute('aria-pressed', playing ? 'false' : 'true');
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prev();
        startTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        next();
        startTimer();
      });
    }
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        playing = !playing;
        syncToggle();
        if (playing) startTimer();
        else stopTimer();
      });
    }

    viewport.addEventListener('scroll', function () {
      window.requestAnimationFrame(updatePosition);
    }, { passive: true });

    viewport.addEventListener('pointerenter', function () {
      hoverPaused = true;
      stopTimer();
    });
    viewport.addEventListener('pointerleave', function () {
      hoverPaused = false;
      startTimer();
    });
    viewport.addEventListener('focusin', function () {
      hoverPaused = true;
      stopTimer();
    });
    viewport.addEventListener('focusout', function () {
      hoverPaused = false;
      startTimer();
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) startTimer();
          else stopTimer();
        });
      }, { threshold: 0.15 });
      observer.observe(viewport);
    }

    window.addEventListener('resize', function () {
      updatePosition();
    });

    syncToggle();
    updatePosition();
    startTimer();
  }

  initTypeline();
  initNotesCarousel();
})();