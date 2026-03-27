(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("navList");

  function setNavOpen(isOpen) {
    if (!navList) return;
    navList.classList.toggle("is-open", isOpen);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
    }
  }

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.contains("is-open");
      setNavOpen(!isOpen);
    });

    navList.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.tagName !== "A") return;
      setNavOpen(false);
    });
  }

  // Smooth scrolling + active link tracking
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href") || ""))
    .filter(Boolean);

  function scrollToHash(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();
      scrollToHash(href);
      history.pushState(null, "", href);
    });
  });

  if (sections.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        // pick the most visible intersecting section
        const visible = entries
          .filter((x) => x.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (!visible) return;

        const id = visible.target.getAttribute("id");
        navLinks.forEach((a) => {
          const isCurrent = a.getAttribute("href") === `#${id}`;
          if (isCurrent) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
        });
      },
      { root: null, threshold: [0.2, 0.35, 0.5, 0.65] }
    );

    sections.forEach((s) => observer.observe(s));
  }
})();

