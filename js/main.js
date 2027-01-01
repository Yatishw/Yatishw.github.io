/* Yatish Waghmare — portfolio interactions (no dependencies) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Current year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Word-by-word typewriter ? complete words only, no partial-letter typing.
  var typingEl = document.getElementById('typing');
  if (typingEl) {
    var roles = ['SOC Analyst', 'Threat Analyst', 'Vulnerability Analyst'];
    var roleIndex = 0;

    function typeRole(roleIndex, wordIndex) {
      var words = roles[roleIndex].split(' ');
      if (wordIndex <= words.length) {
        typingEl.textContent = words.slice(0, wordIndex).join(' ');
        setTimeout(function () { typeRole(roleIndex, wordIndex + 1); }, 420);
      } else {
        setTimeout(function () {
          roleIndex = (roleIndex + 1) % roles.length;
          typingEl.textContent = '';
          typeRole(roleIndex, 1);
        }, 1500);
      }
    }

    typingEl.textContent = '';
    if (!reduceMotion) {
      typeRole(0, 1);
    } else {
      typingEl.textContent = 'SOC Analyst';
    }
  }

  // Duplicate marquee content for a seamless infinite loop
  document.querySelectorAll('.marquee__track').forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Stagger hero items slightly for a polished entrance
  document.querySelectorAll('.hero .reveal').forEach(function (el, i) {
    el.style.transitionDelay = (i * 120) + 'ms';
  });

  // Back to top button
  var toTop = document.getElementById('toTop');
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle('is-visible', window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();
