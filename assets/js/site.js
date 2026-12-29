(function () {
  'use strict';
  var current = null; // { frame, poster } of the video that is playing

  function stop() {
    if (!current) return;
    current.frame.replaceWith(current.poster);
    current = null;
  }

  function play(poster) {
    // Swapping one player for another must not move the page
    var top = poster.getBoundingClientRect().top;
    stop();
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(poster.dataset.video) + '?autoplay=1&rel=0';
    frame.title = 'Video: ' + poster.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    poster.replaceWith(frame);
    current = { frame: frame, poster: poster };
    frame.focus({ preventScroll: true });
    window.scrollBy({ top: frame.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  // Without JavaScript the posters are links to YouTube. Turn them into play buttons.
  document.querySelectorAll('a.poster').forEach(function (link) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.dataset.video = link.dataset.video;
    button.dataset.title = link.dataset.title;
    while (link.firstChild) button.appendChild(link.firstChild);
    button.querySelector('.play-label').textContent = 'Play video';
    button.addEventListener('click', function () { play(button); });
    link.replaceWith(button);
  });

  function shuffled(items) {
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = items[i]; items[i] = items[j]; items[j] = t;
    }
    return items;
  }

  // Videos page: new order on each visit
  var list = document.querySelector('[data-videos]');
  if (list) {
    var shuffle = function () {
      stop();
      shuffled(Array.from(list.children)).forEach(function (el) { list.appendChild(el); });
    };
    shuffle();
    var again = document.querySelector('[data-shuffle]');
    again.hidden = false;
    again.addEventListener('click', function () {
      shuffle();
      document.querySelector('[data-status]').textContent =
        'New order. First video: ' + list.querySelector('.poster').dataset.title;
    });
  }

  // Home page: one paper at a time, picked at random
  var featured = document.querySelector('[data-featured]');
  if (featured && featured.children.length > 1) {
    var order = shuffled(Array.from(featured.children));
    var at = 0;
    var show = function () {
      stop();
      order.forEach(function (el, i) { el.hidden = i !== at; });
    };
    show();
    featured.setAttribute('aria-live', 'polite');
    var next = document.querySelector('[data-next]');
    next.hidden = false;
    next.addEventListener('click', function () { at = (at + 1) % order.length; show(); });
  }

  // Small screens: collapse the menu
  var menu = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  menu.hidden = false;
  document.documentElement.classList.add('js');
  menu.addEventListener('click', function () {
    var open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { menu.click(); menu.focus(); }
  });
})();
