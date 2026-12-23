/* StoryGlow website: optional scroll reveal.
   Content is fully visible without this script. It only runs when the
   visitor has not asked for reduced motion. */
(function () {
  'use strict';

  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

  // Only hide items that start below the fold, so nothing on screen flickers.
  var fold = window.innerHeight;
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < fold) {
      el.classList.add('is-visible');
    }
    observer.observe(el);
  });
  document.documentElement.classList.add('js');
})();

/* The demos: a page that reads itself, a fox to animate, and the reading buddies.
   There is no sound, so words are timed by their length. As in the app, the buddy leaves each
   word early and lands as the next one starts. With Reduce Motion nothing starts by itself,
   and the buddy moves from word to word without hopping. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.documentElement.classList.add('has-demos');

  function wordSeconds(text) {
    var letters = text.replace(/[^A-Za-z]/g, '').length;
    var pause = /[.?!]/.test(text) ? 0.55 : /,/.test(text) ? 0.25 : 0;
    return 0.2 + letters * 0.05 + pause;
  }

  function ReadAlong(line, page) {
    this.page = page;
    this.line = line;
    this.words = Array.prototype.slice.call(line.querySelectorAll('.word'));
    this.buddy = line.querySelector('.buddy');
    this.glowFrom = line.getAttribute('data-glow-from');
    this.index = -1;
    this.timers = [];
  }

  ReadAlong.prototype.spot = function (i) {
    var word = this.words[i];
    return { x: word.offsetLeft + word.offsetWidth / 2, y: word.offsetTop };
  };

  ReadAlong.prototype.place = function (i) {
    var to = this.spot(i);
    this.buddy.style.transform = 'translate(' + to.x + 'px,' + to.y + 'px)';
    this.buddy.style.opacity = 1;
    if (this.flight) { this.flight.cancel(); this.flight = null; }
  };

  ReadAlong.prototype.hop = function (from, to, seconds) {
    if (reduce.matches || !this.buddy.animate) return;
    var a = this.spot(from), b = this.spot(to);
    var arc = Math.min(36, Math.max(10, Math.hypot(b.x - a.x, b.y - a.y) * 0.35));
    var frames = [];
    for (var n = 0; n <= 10; n++) {
      var t = n / 10;
      frames.push({
        transform: 'translate(' + (a.x + (b.x - a.x) * t) + 'px,' +
          (a.y + (b.y - a.y) * t - arc * 4 * t * (1 - t)) + 'px)'
      });
    }
    // Held at the end until place() moves the buddy itself, so it never flicks back.
    this.flight = this.buddy.animate(frames, { duration: seconds * 1000, fill: 'forwards' });
  };

  ReadAlong.prototype.light = function (i) {
    this.words.forEach(function (word, n) { word.classList.toggle('is-lit', n === i); });
    if (this.page && this.glowFrom) {
      var from = this.words.findIndex(function (w) { return w.textContent === this.glowFrom; }, this);
      this.page.classList.toggle('is-glowing', i >= from);
    }
  };

  ReadAlong.prototype.later = function (seconds, action) {
    this.timers.push(setTimeout(action.bind(this), seconds * 1000));
  };

  ReadAlong.prototype.step = function () {
    this.timers = [];
    var i = this.index = (this.index + 1) % this.words.length;
    var seconds = wordSeconds(this.words[i].textContent);
    this.light(i);
    this.place(i);
    if (i === this.words.length - 1) {
      this.later(seconds + 1.6, function () { this.buddy.style.opacity = 0; });
      this.later(seconds + 2.4, this.step);
      return;
    }
    var flight = Math.min(0.35, seconds);
    this.later(seconds - flight, function () { this.hop(i, i + 1, flight); });
    this.later(seconds, this.step);
  };

  ReadAlong.prototype.play = function () { if (!this.timers.length) this.step(); };

  ReadAlong.prototype.stop = function () {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  };

  document.querySelectorAll('[data-demo]').forEach(function (demo) {
    var line = demo.querySelector('[data-read-along]');
    var reader = line && new ReadAlong(line, demo.querySelector('.book-page'));
    var toggle = demo.querySelector('[data-demo-toggle]');
    var wanted = !reduce.matches, visible = false;

    function update() {
      var runs = wanted && visible && !document.hidden;
      demo.classList.toggle('is-paused', !runs);
      demo.classList.toggle('is-stopped', !wanted);
      toggle.querySelector('span').textContent = wanted ? 'Pause' : 'Play';
      if (reader) { if (runs) reader.play(); else reader.stop(); }
    }

    // The fox has nothing to play while the device asks for less motion.
    toggle.hidden = !reader && reduce.matches;
    toggle.addEventListener('click', function () { wanted = !wanted; update(); });
    document.addEventListener('visibilitychange', update);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        update();
      }, { threshold: 0.15 }).observe(demo);
    } else {
      visible = true;
    }
    if (reader) {
      reader.light(0);
      reader.place(0);
      window.addEventListener('resize', function () { reader.place(Math.max(0, reader.index)); });
    }

    function choices(selector, choose) {
      var buttons = demo.querySelectorAll(selector);
      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
          choose(button);
          if (!reduce.matches) wanted = true;
          update();
        });
      });
    }

    var scene = demo.querySelector('.scene--stage');
    if (scene) scene.setAttribute('data-fx', 'wobble');
    choices('[data-effect]', function (button) {
      scene.setAttribute('data-fx', button.getAttribute('data-effect'));
      demo.querySelector('.playground__blurb').textContent = button.getAttribute('data-blurb');
    });
    choices('[data-buddy]', function (button) {
      var name = button.getAttribute('data-buddy');
      reader.buddy.classList.toggle('is-dot', name === 'dot');
      reader.buddy.style.backgroundImage = name === 'dot' ? '' : 'url(images/buddies/' + name + '.webp)';
    });
    update();
  });
})();
