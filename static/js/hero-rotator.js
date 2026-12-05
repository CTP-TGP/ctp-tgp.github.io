/* Hero banner rotators — CTP The Great Pyramid Project & Campus.
   Two rotators, same specs: 10 landscape pyramid renders from
   static/assets/gallery/landscape/. Crossfade/dissolve: two stacked
   <img> layers, .on class swap, 2s opacity transition (see
   corporate.css .hero-slide). Toggle arrows step one slide and restart
   the 11s auto-advance timer. Default slide is the aerial hero first,
   then the rest shuffle. Pauses when the tab is hidden; disabled when
   prefers-reduced-motion. */
(function () {
  var slides = [
    {"src": "assets/gallery/landscape/pyramid-campus-aerial-hero.jpg", "alt": "CTP The Great Pyramid Project & Campus — aerial view at dusk"},
    {"src": "assets/gallery/landscape/pyramid-campus-dusk-aerial.jpg", "alt": "CTPHQ pyramid campus at dusk, aerial view"},
    {"src": "assets/gallery/landscape/pyramid-campus-dusk-wide.jpg", "alt": "CTPHQ pyramid campus at dusk, wide aerial view"},
    {"src": "assets/gallery/landscape/pyramid-campus-dusk-beam.jpg", "alt": "CTPHQ pyramid with light beam at dusk"},
    {"src": "assets/gallery/landscape/pyramid-campus-dusk-lawn.jpg", "alt": "CTPHQ pyramid campus at dusk over lawns and ponds"},
    {"src": "assets/gallery/landscape/pyramid-campus-dusk-residential.jpg", "alt": "CTPHQ pyramid campus at dusk with residential buildings"},
    {"src": "assets/gallery/landscape/pyramid-campus-night-twin-beams.jpg", "alt": "CTPHQ pyramid campus at night with twin light beams"},
    {"src": "assets/gallery/landscape/pyramid-tower-sunset-beam.jpg", "alt": "CTPHQ pyramid tower at sunset with light beam"},
    {"src": "assets/gallery/landscape/pyramid-tower-sunset-waterfront.jpg", "alt": "CTPHQ pyramid tower at sunset over the waterfront"},
    {"src": "assets/gallery/landscape/pyramid-aerial-dusk-beam.jpg", "alt": "CTPHQ pyramid aerial at dusk with light beam"}
  ];
  function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function makeRotator(ids) {
    var a = document.getElementById(ids.a);
    var b = document.getElementById(ids.b);
    if (!a || !b) return;
    var prevBtn = document.getElementById(ids.prev);
    var nextBtn = document.getElementById(ids.next);
    var cur = a, nxt = b, idx = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var order = [slides[0]].concat(shuffle(slides.slice(1)));
    function mobileSrc(src) { return src.replace(/\.jpg$/, '-800.jpg'); }
    function setSlide(img, s) {
      /* Mobile delivery: the <picture> media query serves the -800 file on
         phones regardless of DPR. Set the <source> first, then the img's
         srcset/src, so the browser picks from the picture sources. */
      var pic = img.parentNode;
      var source = pic ? pic.querySelector('source') : null;
      if (source) source.setAttribute('srcset', mobileSrc(s.src));
      img.setAttribute('srcset', mobileSrc(s.src) + ' 800w, ' + s.src + ' 1280w');
      img.src = s.src;
      img.alt = s.alt;
    }
    function preload(src) {
      var im = new Image();
      if (window.matchMedia && window.matchMedia('(max-width: 800px)').matches) { im.src = mobileSrc(src); }
      else { im.src = src; }
    }
    function show(i) {
      var s = order[i];
      setSlide(nxt, s);
      nxt.classList.add("on"); cur.classList.remove("on");
      var t = cur; cur = nxt; nxt = t;
      preload(order[(i + 1) % order.length].src);
    }
    function goTo(i) {
      idx = (i + order.length) % order.length;
      show(idx);
      restart();
    }
    setSlide(a, order[0]); a.classList.add("on");
    preload(order[1].src);
    if (reduce) {
      if (prevBtn) prevBtn.addEventListener("click", function () { goTo(idx - 1); });
      if (nextBtn) nextBtn.addEventListener("click", function () { goTo(idx + 1); });
      return;
    }
    var timer = null;
    function next() {
      idx = (idx + 1) % order.length;
      if (idx === 0) { order = [order[0]].concat(shuffle(order.slice(1))); }
      show(idx);
    }
    function start() { if (!timer) timer = setInterval(next, 11000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function restart() { stop(); start(); }
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(idx + 1); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    start();
  }
  makeRotator({a: "hero-img-a", b: "hero-img-b", prev: "hero-prev", next: "hero-next"});
  makeRotator({a: "hero-wide-img-a", b: "hero-wide-img-b", prev: "hero-wide-prev", next: "hero-wide-next"});
})();
