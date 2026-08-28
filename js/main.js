(function () {
  "use strict";

  /* ---------- sticky header shadow ---------- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile nav drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");

  function openNav() {
    if (!mobileNav) return;
    mobileNav.setAttribute("data-open", "true");
    navToggle && navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeNav() {
    if (!mobileNav) return;
    mobileNav.setAttribute("data-open", "false");
    navToggle && navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", openNav);
    mobileNav.querySelectorAll("[data-nav-close]").forEach(function (el) {
      el.addEventListener("click", closeNav);
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- lightbox gallery (detail page) ---------- */
  var grid = document.getElementById("galleryGrid");
  var lightbox = document.getElementById("lightbox");
  var lightboxFrame = document.getElementById("lightboxFrame");

  if (grid && lightbox && lightboxFrame) {
    var photos = Array.prototype.slice.call(grid.querySelectorAll("button"));
    var current = 0;

    function render(index) {
      current = (index + photos.length) % photos.length;
      var source = photos[current].querySelector(".ph");
      var clone = source.cloneNode(true);

      var oldPh = lightboxFrame.querySelector(".ph");
      if (oldPh) oldPh.remove();
      lightboxFrame.insertBefore(clone, lightboxFrame.firstChild);
    }

    function open(index) {
      render(index);
      lightbox.setAttribute("data-open", "true");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.setAttribute("data-open", "false");
      document.body.style.overflow = "";
    }

    photos.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        open(i);
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", close);
    document.getElementById("lightboxPrev").addEventListener("click", function () {
      render(current - 1);
    });
    document.getElementById("lightboxNext").addEventListener("click", function () {
      render(current + 1);
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (lightbox.getAttribute("data-open") !== "true") return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(current - 1);
      if (e.key === "ArrowRight") render(current + 1);
    });
  }
})();
