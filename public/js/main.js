/* AYER PHOTO BOOTH - interactions */
(function () {
  "use strict";

  /* ---- Year ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Marquee pause / play ---- */
  document.querySelectorAll("[data-marquee]").forEach(function (root) {
    var btn = root.querySelector("[data-marquee-toggle]");
    if (!btn) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.add("is-paused");
      return;
    }
    btn.addEventListener("click", function () {
      var paused = root.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
      btn.setAttribute("aria-label", paused ? "Play scrolling text" : "Pause scrolling text");
      btn.textContent = paused ? "Play" : "Pause";
    });
  });

  /* ---- Sticky nav shadow ---- */
  var nav = document.querySelector(".nav");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    var mobile = function () { return window.matchMedia("(max-width: 960px)").matches; };
    var setOpen = function (open) {
      burger.classList.toggle("open", open);
      links.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
      if (!open) links.querySelectorAll(".nav-item.open").forEach(function (i) { i.classList.remove("open"); });
    };
    burger.addEventListener("click", function () { setOpen(!links.classList.contains("open")); });
    /* On mobile a dropdown toggle expands its submenu instead of navigating. */
    links.querySelectorAll(".dd-toggle").forEach(function (t) {
      t.addEventListener("click", function (e) {
        if (!mobile()) return;
        e.preventDefault();
        t.closest(".nav-item").classList.toggle("open");
      });
    });
    links.querySelectorAll("a:not(.dd-toggle)").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) setOpen(false);
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }

  /* ---- Lightbox for [data-lightbox] groups ---- */
  var groups = {};
  document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
    var g = btn.getAttribute("data-lightbox");
    (groups[g] = groups[g] || []).push(btn);
  });
  if (Object.keys(groups).length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.innerHTML =
      '<img alt="" />' +
      '<button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&#8249;</button>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-count" aria-live="polite"></div>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), count = box.querySelector(".lb-count");
    var items = [], idx = 0, last = null;
    var show = function () {
      var it = items[idx];
      img.src = it.getAttribute("data-full");
      img.alt = it.querySelector("img") ? it.querySelector("img").alt : "";
      count.textContent = (idx + 1) + " / " + items.length;
    };
    var open = function (g, i) {
      items = groups[g]; idx = i; last = document.activeElement;
      show(); box.classList.add("open"); document.body.style.overflow = "hidden";
      box.querySelector(".lb-close").focus();
    };
    var close = function () {
      box.classList.remove("open"); img.src = ""; document.body.style.overflow = "";
      if (last && last.focus) last.focus();
    };
    var step = function (d) { idx = (idx + d + items.length) % items.length; show(); };
    Object.keys(groups).forEach(function (g) {
      groups[g].forEach(function (btn, i) {
        btn.addEventListener("click", function () { open(g, i); });
      });
    });
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    box.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
    var sx = 0;
    box.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
})();
