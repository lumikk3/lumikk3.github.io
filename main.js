(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 顶栏与阅读进度 ---------- */
  const header = $(".site-header");
  const progress = $("#scrollProgress");

  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progress.style.width = pct + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 移动端菜单 ---------- */
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");

  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!open));
  };

  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  }

  $$("#mobileMenu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  const desktopQuery = window.matchMedia("(min-width: 901px)");
  const handleDesktop = (event) => {
    if (event.matches) setMenu(false);
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktop);
  else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktop);

  /* ---------- 入场动效 ---------- */
  const revealEls = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- 导航高亮 ---------- */
  const sections = ["work", "approach", "skills", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$(".nav-link");

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-36% 0px -56% 0px" },
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- 项目图库 ---------- */
  $$(".thumbs").forEach((gallery) => {
    const media = gallery.closest(".project-media");
    const mainBtn = media ? media.querySelector(".shot-main") : null;
    const mainImg = mainBtn ? mainBtn.querySelector("img") : null;
    const indexLabel = media ? media.querySelector(".shot-index") : null;
    const thumbs = $$(".thumb", gallery);

    thumbs.forEach((thumb, i) => {
      thumb.addEventListener("click", () => {
        const src = thumb.getAttribute("data-src");
        const caption = thumb.getAttribute("data-caption") || "";
        const alt = thumb.getAttribute("data-alt") || caption;

        if (mainImg && src) {
          mainImg.src = src;
          mainImg.alt = alt;
        }
        if (mainBtn && src) {
          mainBtn.setAttribute("data-lightbox", src);
          mainBtn.setAttribute("data-caption", caption);
        }
        thumbs.forEach((t) => t.classList.toggle("active", t === thumb));
        if (indexLabel) {
          indexLabel.textContent =
            String(i + 1).padStart(2, "0") + " / " + String(thumbs.length).padStart(2, "0");
        }
      });
    });
  });

  /* ---------- 灯箱 ---------- */
  const lightbox = $("#lightbox");
  const lbImage = $("#lbImage");
  const lbCaption = $("#lbCaption");
  const lbClose = $("#lbClose");

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const openLightbox = (src, caption) => {
    if (!lightbox || !lbImage || !src) return;
    lbImage.src = src;
    lbImage.alt = caption || "项目截图";
    if (lbCaption) lbCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  };

  $$(".shot-main").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      const src = btn.getAttribute("data-lightbox") || (img ? img.getAttribute("src") : "");
      const caption = btn.getAttribute("data-caption") || (img ? img.alt : "");
      openLightbox(src, caption);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
      closeLightbox();
    }
  });
})();