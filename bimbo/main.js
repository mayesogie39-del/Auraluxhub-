(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#yr").textContent = new Date().getFullYear();

  // hero landing: shake + shock ring when her photo lands
  var hero = $(".hero");
  if (!reduce) setTimeout(function () { hero.classList.add("shake"); }, 1450);

  // lightbox
  var lb = $("#lightbox");
  function openLB(src, alt) { $("img", lb).src = src; $("img", lb).alt = alt || ""; lb.hidden = false; }
  lb.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") lb.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });
  var clamp = function (v, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  // visibility helper (no IntersectionObserver dependency, so things always appear)
  var views = [];
  function onView(el, th, cb) { views.push({ el: el, th: th, cb: cb }); }
  function checkViews() {
    for (var i = views.length - 1; i >= 0; i--) {
      var v = views[i], r = v.el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight * (1 - v.th)) { views.splice(i, 1); v.cb(); }
    }
  }

  // 3D swipe decks
  all("[data-deck]").forEach(function (el) {
    var stage = $(".deck-stage", el), cards = all(".dcard", el).length ? Array.prototype.slice.call(el.querySelectorAll(".dcard")) : [];
    var n = cards.length, f = 0, target = 0, raf = 0, drag = null, moved = 0, startCard = null;
    function render() {
      var S = Math.min(stage.clientWidth * 0.3, 150);
      cards.forEach(function (c, i) {
        var d = ((i - f + n / 2) % n + n) % n - n / 2, a = Math.abs(d);
        if (n === 2) d = i - f, a = Math.abs(d);
        var ry = clamp(-d * 36, -62, 62), sc = 1 - Math.min(a, 3) * 0.08, op = a > 3.2 ? 0 : 1 - Math.max(0, a - 2) * .7;
        c.style.transform = "translate3d(" + (d * S) + "px," + (a * 10) + "px," + (-a * 130) + "px) rotateY(" + ry + "deg) scale(" + sc + ")";
        c.style.opacity = op; c.style.zIndex = Math.round(100 - a * 10); c.classList.toggle("front", a < .5);
      });
    }
    function loop() { f += (target - f) * .13; if (Math.abs(target - f) < .002) { f = target; raf = 0; } else raf = requestAnimationFrame(loop); render(); }
    function go(t) { target = t; if (!raf) raf = requestAnimationFrame(loop); }
    render();
    var spacing = function () { return Math.min(stage.clientWidth * 0.3, 150) * 1.1; };
    stage.addEventListener("pointerdown", function (e) {
      drag = { x: e.clientX, f: f }; moved = 0; startCard = e.target.closest(".dcard"); stage.setPointerCapture(e.pointerId);
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
      f = target = drag.f - dx / spacing(); render();
    });
    function up() {
      if (!drag) return; drag = null;
      if (moved < 7 && startCard) {
        var i = cards.indexOf(startCard), d = ((i - f + n / 2) % n + n) % n - n / 2;
        if (Math.abs(d) < .5) { var im = $("img", startCard); openLB(im.src, im.alt); }
        else go(Math.round(f + d));
      } else go(Math.round(f));
    }
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    $(".dprev", el).addEventListener("click", function () { go(Math.round(target) - 1); });
    $(".dnext", el).addEventListener("click", function () { go(Math.round(target) + 1); });
    stage.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); go(Math.round(target) + (e.deltaX > 0 ? 1 : -1)); } }, { passive: false });
    // float in: cards swing in from the side
    var last = 0;
    ["pointerdown", "wheel"].forEach(function (t) { stage.addEventListener(t, function () { last = Date.now(); }); });
    el.querySelectorAll(".deck-ui button").forEach(function (b) { b.addEventListener("click", function () { last = Date.now(); }); });
    if (reduce) el.classList.add("in");
    else onView(el, .1, function () { el.classList.add("in"); f = 3; render(); go(0); });
    if (el.hasAttribute("data-auto") && !reduce) setInterval(function () {
      var r = el.getBoundingClientRect();
      if (drag || Date.now() - last < 5000 || r.bottom < 0 || r.top > innerHeight || !el.classList.contains("in")) return;
      go(Math.round(target) + 1);
    }, 3200);
  });

  // photo ring: a real 3D circle, photos separated, backs visible
  var ring = $("#ring"), rw = $("#ringwrap");
  if (ring) {
    var logo = $(".brand img, .nav img") ? ($(".brand img, .nav img").getAttribute("src")) : "img/logo-a.webp";
    var rcs = Array.prototype.slice.call(ring.children).map(function (im) {
      var d = document.createElement("div"); d.className = "rc"; ring.replaceChild(d, im); d.appendChild(im);
      var bk = document.createElement("div"); bk.className = "rb"; bk.innerHTML = '<img src="img/logo-a.webp" alt=""><span>Bimbo<br>for Senate</span>'; d.appendChild(bk);
      return d;
    });
    var ang = 0, vel = 0, auto = reduce ? 0 : .22, rd = null, rmoved = 0, rstart = null, N = rcs.length;
    function layout() {
      var small = rw.clientWidth < 600, n = small ? 8 : N, w = small ? 82 : 150;
      var r = w * (small ? 1.85 : 1.7) / (2 * Math.tan(Math.PI / n));
      rw.style.setProperty("--rw", w + "px"); ring.style.setProperty("--rw", w + "px");
      rcs.forEach(function (c, i) {
        c.style.display = i < n ? "" : "none";
        c.style.transform = "rotateY(" + (i * 360 / n) + "deg) translateZ(" + r + "px)";
      });
    }
    layout(); addEventListener("resize", layout);
    (function tick() {
      if (!rd) { vel += (auto - vel) * .03; ang += vel; }
      ring.style.transform = "rotateX(-15deg) rotateY(" + ang + "deg)"; requestAnimationFrame(tick);
    })();
    rw.addEventListener("pointerdown", function (e) { rd = { x: e.clientX, a: ang, lx: e.clientX }; rmoved = 0; rstart = e.target; rw.setPointerCapture(e.pointerId); });
    rw.addEventListener("pointermove", function (e) {
      if (!rd) return; var dx = e.clientX - rd.x; rmoved = Math.max(rmoved, Math.abs(dx));
      vel = (e.clientX - rd.lx) * .35; rd.lx = e.clientX; ang = rd.a + dx * .35;
    });
    function rup() { if (!rd) return; rd = null; var c = rstart && rstart.closest && rstart.closest(".rc"); if (rmoved < 7 && c && rstart.parentNode === c && rstart.tagName === "IMG") openLB(rstart.src, rstart.alt); }
    rw.addEventListener("pointerup", rup); rw.addEventListener("pointercancel", rup);
  }

  // laptop billboard: plays by itself when you arrive, then the billboard flies out of the screen and fills the page
  var hq = $("#hq"), rig = $("#rig"), lid = $("#lid"), screen = $("#screen"), paper = $("#paper"), sticky = $(".hq-sticky"), lapState = 0;
  function lapScale() { return Math.min(1, (innerWidth - 70) / 900, (innerHeight - 340) / 740); }
  function lapPose(rise, open, lit, zoom) {
    rig.style.transform = "translateY(" + ((1 - rise) * innerHeight * .85) + "px) rotateY(" + ((1 - rise) * -50) + "deg) scale(" + lapScale() * (1 + .1 * zoom) + ")";
    lid.style.transform = "rotateX(" + (-90 + open * 98) + "deg)";
    screen.style.opacity = .1 + .9 * Math.min(1, lit * 1.4); screen.style.filter = "brightness(" + (.35 + .95 * lit) + ")";
    hq.style.setProperty("--lit", lit);
  }
  function showPaper() { paper.classList.add("show"); hq.classList.add("fill"); rig.style.opacity = 0; }
  if (hq) lapPose(0, 0, 0, 0);
  function lapPlay() {
    lapState = 1;
    var top = hq.getBoundingClientRect().top; window.scrollTo({ top: window.scrollY + top, behavior: "instant" });
    var stop = function (e) { e.preventDefault(); };
    var keys = function (e) { if ([32, 33, 34, 35, 36, 38, 40].indexOf(e.keyCode) > -1) e.preventDefault(); };
    window.addEventListener("wheel", stop, { passive: false }); window.addEventListener("touchmove", stop, { passive: false }); window.addEventListener("keydown", keys);
    var unlock = function () { window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); window.removeEventListener("keydown", keys); };
    var t0 = null, flown = false;
    function step(t) {
      t0 = t0 || t; var ms = t - t0;
      var rise = ease(clamp(ms / 1300)), open = ease(clamp((ms - 1100) / 1500)), lit = ease(clamp((ms - 2300) / 1100)), zoom = ease(clamp((ms - 3600) / 900));
      lapPose(rise, open, lit, zoom);
      if (ms > 4500 && !flown) { flown = true; fly(); }
      if (ms < 7000) requestAnimationFrame(step); else { unlock(); lapState = 2; }
    }
    setTimeout(unlock, 9000);
    requestAnimationFrame(step);
  }
  function fly() {
    var bb = $(".bb", screen), sr = sticky.getBoundingClientRect(), r = bb.getBoundingClientRect();
    var f = document.createElement("div"); f.className = "fly"; f.appendChild(bb.cloneNode(true));
    var cr = document.createElement("i"); cr.className = "crinkle"; f.appendChild(cr); sticky.appendChild(f);
    var W = 692, H = 422, sx = r.width / W, sy = r.height / H;
    var x0 = r.left + r.width / 2 - sr.left - W / 2, y0 = r.top + r.height / 2 - sr.top - H / 2;
    var ex = sr.width / 2 - W / 2, ey = sr.height / 2 - H / 2, es = Math.max(sr.width / W, sr.height / H) * 1.03;
    var T = function (x, y, rot, sc) { return "translate(" + x + "px," + y + "px) rotate(" + rot + "deg) scale(" + sc + ")"; };
    var anim = f.animate([
      { transform: T(x0, y0, 0, sx), offset: 0 },
      { transform: T(x0 + (ex - x0) * .12, y0 - 60, -9, Math.max(sx, .3) * 1.5), offset: .28 },
      { transform: T(x0 + (ex - x0) * .55, y0 + (ey - y0) * .5 - 40, 6, es * .55), offset: .6 },
      { transform: T(ex, ey, -2, es * .98), offset: .85 },
      { transform: T(ex, ey, 0, es), offset: 1 }
    ], { duration: 1700, easing: "cubic-bezier(.45,.05,.2,1)", fill: "forwards" });
    cr.animate([{ opacity: .9 }, { opacity: .8, offset: .6 }, { opacity: 0 }], { duration: 1700, fill: "forwards" });
    bb.style.visibility = "hidden";
    setTimeout(function () { showPaper(); }, 1450);
    setTimeout(function () { f.style.transition = "opacity .5s"; f.style.opacity = 0; setTimeout(function () { f.remove(); }, 600); }, 1800);
  }
  function laptop() {
    if (!hq || lapState === 2) return;
    var r = hq.getBoundingClientRect();
    if (reduce) { lapPose(1, 1, 1, 0); showPaper(); lapState = 2; return; }
    if (lapState === 0) {
      if (r.bottom < innerHeight * .3) { lapPose(1, 1, 1, 0); showPaper(); lapState = 2; }
      else if (r.top < innerHeight * .4 && r.top > -innerHeight * .4) lapPlay();
    }
  }

  // holographic phones
  var hs = $("#holostage"), ph = $("#phones");
  if (hs) {
    if (reduce) hs.classList.add("in"); else onView(hs, .08, function () { hs.classList.add("in"); });
    hs.addEventListener("pointermove", function (e) {
      if (reduce) return; var r = hs.getBoundingClientRect();
      ph.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 22 + "deg"); ph.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 10 + "deg");
    });
    hs.addEventListener("pointerleave", function () { ph.style.setProperty("--ry", "0deg"); ph.style.setProperty("--rx", "0deg"); });
  }

  // reveal on scroll + counters
  function count(el) {
    var to = +el.dataset.count, t0 = null;
    if (reduce) { el.textContent = to; return; }
    function step(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var items = all(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        all("[data-count]").length && Array.prototype.forEach.call(e.target.querySelectorAll("[data-count]"), count);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); all("[data-count]").forEach(count); }

  // nav, progress, parallax
  var nav = $("#nav"), bar = $("#progress"), par = all("[data-speed]"), ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    nav.classList.toggle("solid", y > 40);
    laptop(); checkViews();
    if (hs && !reduce && !hs.matches(":hover")) { var hr = hs.getBoundingClientRect(); ph.style.setProperty("--ry", clamp((hr.top + hr.height / 2 - innerHeight / 2) / innerHeight, -1, 1) * -12 + "deg"); }
    if (!reduce && y < innerHeight * 1.2) par.forEach(function (el) {
      el.style.transform = (el.classList.contains("hero-photo") ? "translateX(-50%) " : "") + "translateY(" + (y * parseFloat(el.dataset.speed) * -3) + "px)";
    });
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  // mobile menu
  var burger = $("#burger"), links = $("#links");
  function close() { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () { var o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
})();
