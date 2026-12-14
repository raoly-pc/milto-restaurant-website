const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (header) {
  const syncHeaderScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  syncHeaderScroll();
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
}

if (menuToggle && navigation) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    if (restoreFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !header?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });
}

// Progressive photo lightbox for the Instagram gallery
const galleryTiles = Array.from(document.querySelectorAll(".photo-grid .photo-tile"));

if (galleryTiles.length > 0 && "HTMLDialogElement" in window) {
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Fotoğraf önizleme");
  dialog.innerHTML = `
    <div class="lightbox-inner">
      <div class="lightbox-stage">
        <img class="lightbox-image" alt="">
        <button class="lightbox-nav lightbox-prev" type="button" aria-label="Önceki fotoğraf">‹</button>
        <button class="lightbox-nav lightbox-next" type="button" aria-label="Sonraki fotoğraf">›</button>
        <button class="lightbox-close" type="button" aria-label="Kapat">×</button>
      </div>
      <div class="lightbox-bar">
        <p class="lightbox-caption"></p>
        <a class="lightbox-link" target="_blank" rel="noopener noreferrer">Instagram'da aç ↗</a>
      </div>
    </div>
  `;
  document.body.appendChild(dialog);

  const lbImage = dialog.querySelector(".lightbox-image");
  const lbCaption = dialog.querySelector(".lightbox-caption");
  const lbLink = dialog.querySelector(".lightbox-link");
  const lbPrev = dialog.querySelector(".lightbox-prev");
  const lbNext = dialog.querySelector(".lightbox-next");
  const lbClose = dialog.querySelector(".lightbox-close");

  let activeIndex = 0;
  let lastTrigger = null;

  const showSlide = (index) => {
    activeIndex = (index + galleryTiles.length) % galleryTiles.length;
    const tile = galleryTiles[activeIndex];
    const img = tile.querySelector("img");
    const caption = tile.querySelector(".photo-caption");

    if (img) {
      lbImage.src = img.currentSrc || img.src;
      lbImage.alt = img.alt;
    }
    lbCaption.textContent = tile.dataset.caption || img?.alt || caption?.textContent || "";
    lbLink.href = tile.href;
  };

  galleryTiles.forEach((tile, index) => {
    tile.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      lastTrigger = tile;
      showSlide(index);
      dialog.showModal();
    });
  });

  lbPrev.addEventListener("click", () => showSlide(activeIndex - 1));
  lbNext.addEventListener("click", () => showSlide(activeIndex + 1));
  lbClose.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  dialog.addEventListener("close", () => {
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  });
}

// Subtle scroll reveal for main sections
const revealTargets = document.querySelectorAll(
  ".story-grid, .menu-card, .photo-grid, .video-grid, .visit-grid"
);

if (
  revealTargets.length > 0 &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("js-ready");
  revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
