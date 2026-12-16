(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#yr").textContent = new Date().getFullYear();

  // gallery bubbles
  var box = $("#bubbles");
  (window.GALLERY || []).forEach(function (g, i) {
    var b = document.createElement("button");
    b.className = "bubble s" + (g.size || 1) + (g.size === "w" ? " w" : "") + (g.shape === "sq" ? " sq" : "");
    if (g.size === "w") b.className = "bubble w sq";
    b.style.setProperty("--d", (i % 6) * 90 + "ms");
    b.setAttribute("aria-label", "Open photo: " + (g.alt || ""));
    var im = new Image(); im.src = g.src; im.alt = g.alt || ""; 
    b.appendChild(im);
    b.addEventListener("click", function () {
      var lb = $("#lightbox"); $("img", lb).src = g.src; $("img", lb).alt = g.alt || ""; lb.hidden = false;
    });
    box.appendChild(b);
  });
  $("#lightbox").addEventListener("click", function (e) { if (e.target.tagName !== "IMG") this.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("#lightbox").hidden = true; });

  // reveal on scroll
  var items = all(".reveal, .bubble");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("in"); });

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
  burger.addEventListener("click", function () {
    var o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
})();
