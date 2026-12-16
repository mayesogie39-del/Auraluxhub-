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
    if ("IntersectionObserver" in window && !reduce) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add("in"); f = 3; render(); go(0); o.disconnect(); } }, { threshold: .25 });
      o.observe(el);
    } else el.classList.add("in");
  });

  // photo ring
  var ring = $("#ring"), rw = $("#ringwrap");
  if (ring) {
    var imgs = Array.prototype.slice.call(ring.children), N = imgs.length, ang = 0, vel = 0, auto = reduce ? 0 : .18, rd = null, rmoved = 0, rstart = null;
    function layout() {
      var w = rw.clientWidth < 600 ? 120 : 170; rw.style.setProperty("--rw", w + "px"); ring.style.setProperty("--rw", w + "px");
      var r = (w + 24) / 2 / Math.tan(Math.PI / N);
      imgs.forEach(function (im, i) { im.style.transform = "rotateY(" + (i * 360 / N) + "deg) translateZ(" + r + "px)"; });
    }
    layout(); addEventListener("resize", layout);
    (function tick() {
      if (!rd) { vel += (auto - vel) * .03; ang += vel; }
      ring.style.transform = "rotateX(-6deg) rotateY(" + ang + "deg)"; requestAnimationFrame(tick);
    })();
    rw.addEventListener("pointerdown", function (e) { rd = { x: e.clientX, a: ang, lx: e.clientX }; rmoved = 0; rstart = e.target; rw.setPointerCapture(e.pointerId); });
    rw.addEventListener("pointermove", function (e) {
      if (!rd) return; var dx = e.clientX - rd.x; rmoved = Math.max(rmoved, Math.abs(dx));
      vel = (e.clientX - rd.lx) * .35; rd.lx = e.clientX; ang = rd.a + dx * .35;
    });
    function rup() { if (!rd) return; rd = null; if (rmoved < 7 && rstart && rstart.tagName === "IMG") openLB(rstart.src, rstart.alt); }
    rw.addEventListener("pointerup", rup); rw.addEventListener("pointercancel", rup);
  }

  // laptop billboard (scroll driven)
  var hq = $("#hq"), rig = $("#rig"), lid = $("#lid"), screen = $("#screen"), cap = $("#hqcap"), hint = $("#hqhint");
  function laptop() {
    if (!hq || reduce) { if (lid) { lid.style.transform = "rotateX(-8deg)"; screen.style.opacity = 1; screen.style.filter = "none"; cap.classList.add("on"); hint.style.display = "none"; } return; }
    var r = hq.getBoundingClientRect(), total = hq.offsetHeight - innerHeight;
    var p = clamp(-r.top / total, 0, 1);
    var rise = ease(clamp(p / .3)), open = ease(clamp((p - .22) / .38)), lit = clamp((p - .52) / .22);
    var s = Math.min(1, (innerWidth - 70) / 900, (innerHeight - 340) / 740);
    rig.style.transform = "translateY(" + ((1 - rise) * innerHeight * .85) + "px) rotateY(" + ((1 - rise) * -50 + (1 - open) * 0) + "deg) scale(" + s * (1 + .12 * ease(clamp((p - .6) / .4))) + ")";
    lid.style.transform = "rotateX(" + (-90 + open * 98) + "deg)";
    screen.style.opacity = .12 + .88 * lit; screen.style.filter = "brightness(" + (.4 + .6 * lit) + ")";
    hq.style.setProperty("--lit", lit);
    cap.classList.toggle("on", p > .78); hint.style.visibility = p < .12 ? "visible" : "hidden";
  }

  // holographic phones
  var hs = $("#holostage"), ph = $("#phones");
  if (hs) {
    if ("IntersectionObserver" in window && !reduce) {
      var ho = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { hs.classList.add("in"); ho.disconnect(); } }, { threshold: .25 }); ho.observe(hs);
    } else hs.classList.add("in");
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
    laptop();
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
