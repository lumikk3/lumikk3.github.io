(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = $(".site-header");
  const progress = $("#scrollProgress");
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progress.style.width = pct + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!open));
  };
  if (menuBtn) {
    menuBtn.addEventListener("click", () =>
      setMenu(!document.body.classList.contains("menu-open")),
    );
  }
  $$("#mobileMenu a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false)),
  );
  const desktopQuery = window.matchMedia("(min-width: 981px)");
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", (e) => {
      if (e.matches) setMenu(false);
    });
  }
  const closeLightbox = () => {
    const lightbox = $("#lightbox");
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
      closeLightbox();
    }
  });
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
  const heroReveals = $$(".hero .reveal");
  if (reduceMotion) {
    heroReveals.forEach((el) => el.classList.add("in"));
  } else {
    requestAnimationFrame(() => {
      heroReveals.forEach((el, i) => {
        window.setTimeout(() => el.classList.add("in"), 70 + i * 95);
      });
    });
  }
  const sections = ["work", "approach", "skills", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$(".nav-link");
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id,
              );
            });
          }
        });
      },
      { rootMargin: "-34% 0px -56% 0px" },
    );
    sections.forEach((section) => spy.observe(section));
  }
  const glow = $("#cursorGlow");
  if (glow && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        glow.style.transform =
          "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      },
      { passive: true },
    );
  }
  const heroVisual = $("#heroVisual");
  const consoleEl = $("#console");
  if (
    heroVisual &&
    consoleEl &&
    window.matchMedia("(pointer: fine)").matches &&
    !reduceMotion
  ) {
    heroVisual.addEventListener(
      "pointermove",
      (e) => {
        const r = heroVisual.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        consoleEl.style.transform =
          "rotateY(" +
          ((x - 0.5) * 7).toFixed(2) +
          "deg) rotateX(" +
          ((0.5 - y) * 5).toFixed(2) +
          "deg) translateY(-3px)";
        consoleEl.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        consoleEl.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      },
      { passive: true },
    );
    heroVisual.addEventListener("pointerleave", () => {
      consoleEl.style.transform = "";
    });
  }
  const steps = $$(".step");
  const eventLog = $("#eventLog");
  const budgetBar = $("#budgetBar");
  const budgetValue = $("#budgetValue");
  const stages = [
    {
      budget: 34,
      logs: [
        ["info", "PLAN", "diff parsed · 3 files / +128 -42"],
        ["ok", "PLAN", "roles assigned · 3 + verifier"],
      ],
    },
    {
      budget: 58,
      logs: [
        ["info", "ACT", "tool_call · read_file(path=app/cart.py)"],
        ["ok", "ACT", "idempotency_key = 7d1c… · 214ms"],
      ],
    },
    {
      budget: 74,
      logs: [
        ["warn", "OBSERVE", "timeout recovered · retry #1"],
        ["ok", "OBSERVE", "result normalized · schema valid"],
      ],
    },
    {
      budget: 91,
      logs: [
        ["info", "VERIFY", "independent verifier · checking 2 findings"],
        ["ok", "VERIFY", "checkpoint saved · resume verified"],
      ],
    },
  ];
  let currentStage = 0;
  let autoTimer = null;
  let logCounter = 0;
  const appendLog = (level, tag, text) => {
    if (!eventLog) return;
    const line = document.createElement("div");
    line.className = "log-line";
    const time = document.createElement("span");
    const d = new Date(Date.now() + logCounter * 1000);
    time.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    const badge = document.createElement("b");
    badge.className = level;
    badge.textContent = tag || "";
    line.append(time, badge, " " + text);
    eventLog.appendChild(line);
    logCounter += 1;
    while (eventLog.children.length > 8) {
      eventLog.removeChild(eventLog.firstElementChild);
    }
  };
  const setStage = (index) => {
    currentStage = index;
    steps.forEach((step, i) => step.classList.toggle("active", i === index));
    const stage = stages[index];
    if (!stage) return;
    if (budgetBar) budgetBar.style.width = stage.budget + "%";
    if (budgetValue) budgetValue.textContent = stage.budget + "%";
    stage.logs.forEach((entry) => appendLog(entry[0], entry[1], entry[2]));
  };
  steps.forEach((step, i) => {
    const activate = () => {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
      setStage(i);
    };
    step.addEventListener("click", activate);
    step.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
  if (steps.length) {
    setStage(0);
    if (!reduceMotion) {
      autoTimer = window.setInterval(() => {
        setStage((currentStage + 1) % stages.length);
      }, 2800);
    }
  }
  $$(".thumbs").forEach((gallery) => {
    const mediaWrap = gallery.parentElement;
    const mainBtn = mediaWrap ? mediaWrap.querySelector(".shot-main") : null;
    const mainImg = mainBtn ? mainBtn.querySelector("img") : null;
    const meta = mediaWrap
      ? mediaWrap.querySelector(".shot-meta span:last-child")
      : null;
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
        if (mainBtn) {
          mainBtn.setAttribute("data-lightbox", src || "");
          mainBtn.setAttribute("data-caption", caption);
        }
        thumbs.forEach((t) => t.classList.toggle("active", t === thumb));
        if (meta) {
          meta.textContent =
            "0" + (i + 1) + " / 0" + thumbs.length + " · 点击缩略图切换";
        }
      });
    });
  });
  const lightbox = $("#lightbox");
  const lbImage = $("#lbImage");
  const lbCaption = $("#lbCaption");
  const lbClose = $("#lbClose");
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
      const src =
        btn.getAttribute("data-lightbox") ||
        (img ? img.getAttribute("src") : "");
      const caption = btn.getAttribute("data-caption") || (img ? img.alt : "");
      openLightbox(src, caption);
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
