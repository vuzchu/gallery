(function () {
  "use strict";

  /* ---------- side panel (nav drawer on mobile, static sidebar on desktop) ---------- */
  var sideToggle = document.getElementById("sideToggle");
  var sidePanel = document.getElementById("sidePanel");
  var sideClose = document.getElementById("sideClose");
  var sideBackdrop = document.getElementById("sideBackdrop");

  function openSide() {
    if (!sidePanel) return;
    sidePanel.setAttribute("data-open", "true");
    sideBackdrop && sideBackdrop.setAttribute("data-open", "true");
    sideToggle && sideToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeSide() {
    if (!sidePanel) return;
    sidePanel.setAttribute("data-open", "false");
    sideBackdrop && sideBackdrop.setAttribute("data-open", "false");
    sideToggle && sideToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (sideToggle && sidePanel) {
    sideToggle.addEventListener("click", openSide);
    sideClose && sideClose.addEventListener("click", closeSide);
    sideBackdrop && sideBackdrop.addEventListener("click", closeSide);
    sidePanel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeSide);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSide();
    });
  }

  /* ---------- like toggle (portfolio + gallery cards) ---------- */
  document.querySelectorAll(".photo-card__like").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var liked = btn.getAttribute("data-liked") === "true";
      var countEl = btn.querySelector(".like-count");
      var count = parseInt(countEl.textContent, 10) || 0;
      btn.setAttribute("data-liked", liked ? "false" : "true");
      countEl.textContent = liked ? count - 1 : count + 1;
    });
  });

  /* ---------- lightbox gallery (detail page) ---------- */
  var grid = document.getElementById("galleryGrid");
  var lightbox = document.getElementById("lightbox");
  var lightboxFrame = document.getElementById("lightboxFrame");

  if (grid && lightbox && lightboxFrame) {
    var photos = Array.prototype.slice.call(grid.querySelectorAll(".photo-card__link"));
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
