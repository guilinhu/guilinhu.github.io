(function () {
  var root = document.documentElement;

  // Light / dark theme toggle (initial theme is set inline in <head>).
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Open external links in a new tab.
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname !== window.location.hostname) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  // "N more authors" -> full author list.
  document.querySelectorAll('.more-authors').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.more-authors-wrap');
      wrap.replaceWith(document.createTextNode(btn.getAttribute('data-authors')));
    });
  });

  // Abstract toggles.
  document.querySelectorAll('.abstract-toggle').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  // Gallery lightbox (falls back to opening the image if <dialog> is unsupported).
  var box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    var big = box.querySelector('img');
    document.querySelectorAll('.gallery-item').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        big.src = link.href;
        big.alt = link.querySelector('img').alt;
        box.showModal();
      });
    });
    box.addEventListener('click', function () { box.close(); });
  }
})();
