(function () {
  // Smooth scroll for in-page links, and close the mobile menu after a tap.
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');

  function setMenu(open) {
    header.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setMenu(!header.classList.contains('open'));
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      e.preventDefault();
      if (id) {
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setMenu(false);
    });
  });

  // Hero title: letters spread, fade and grow over the first 400px of scroll.
  var title = document.getElementById('hero-title');
  var ticking = false;
  function updateTitle() {
    var p = Math.min(window.scrollY / 400, 1);
    title.style.letterSpacing = (4 + p * 12) + 'px';
    title.style.opacity = Math.max(0.4, 1 - p * 0.6);
    title.style.transform = 'scale(' + (1 + p * 0.1) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateTitle); }
  }, { passive: true });
  updateTitle();

  // Reveal sections as they scroll into view.
  var targets = document.querySelectorAll('.reveal, .reveal-fade');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
