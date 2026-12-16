(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#yr").textContent = new Date().getFullYear();

  // hero landing: shake + shock ring when her photo lands
  var hero = $(".hero");
  if (!reduce) setTimeout(function () { hero.classList.add("shake"); }, 1450);

  // photo zoom
  var lb = $("#lightbox");
  all("[data-zoom]").forEach(function (f) {
    f.addEventListener("click", function () {
      var im = $("img", f); $("img", lb).src = im.src; $("img", lb).alt = im.alt; lb.hidden = false;
    });
  });
  lb.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") lb.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });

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

  // mouse tilt on photos (desktop)
  if (!reduce && matchMedia("(hover:hover)").matches) all("[data-tilt]").forEach(function (f) {
    f.addEventListener("mousemove", function (e) {
      var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      f.style.transform = "perspective(700px) rotateY(" + x * 12 + "deg) rotateX(" + -y * 12 + "deg) scale(1.05)";
    });
    f.addEventListener("mouseleave", function () { f.style.transform = ""; });
  });

  // nav, progress, parallax
  var nav = $("#nav"), bar = $("#progress"), par = all("[data-speed]"), ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    nav.classList.toggle("solid", y > 40);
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
