/* =====================================================
   portfolio-filter.js — renders cards from portfolio-data.js,
   handles the two-tier filter (group tabs + category pills),
   and drives the fullscreen project modal.
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.PORTFOLIO_DATA || [];
  if (!DATA.length) return;

  const GD_CATS = [
    ["logo-design", "Logo Design"], ["social-media", "Social Media"], ["branding", "Branding"],
    ["packaging", "Packaging"], ["print-media", "Print Media"], ["business-card", "Business Card"],
    ["ui-design", "UI Design"]
  ];
  const DEV_CATS = [
    ["wordpress", "WordPress"], ["elementor", "Elementor"], ["woocommerce", "WooCommerce"],
    ["business-website", "Business Website"], ["landing-page", "Landing Page"], ["portfolio-website", "Portfolio Website"]
  ];

  const svgExpand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg>';

  function cardHTML(p) {
    return `
      <article class="portfolio-card glass-lite" data-id="${p.id}" data-group="${p.group}" data-category="${p.category}">
        <div class="portfolio-card__media">
          <img src="${p.image}" alt="${p.title} — ${p.categoryLabel}" loading="lazy" width="900" height="675">
          <span class="portfolio-card__badge">${p.categoryLabel}</span>
        </div>
        <div class="portfolio-card__body">
          <div class="portfolio-card__title">${p.title}</div>
          <p class="portfolio-card__desc">${p.description}</p>
          <span class="portfolio-card__cta">View Project ${svgExpand}</span>
        </div>
      </article>`;
  }

  function renderInto(selector, list) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.innerHTML = list.map(cardHTML).join("");
    Array.from(el.children).forEach((child, i) => child.style.setProperty("--i", i));
  }

  /* ---------- Featured strips (homepage + portfolio page) ---------- */
  renderInto("[data-featured='graphic-design']", DATA.filter(p => p.group === "graphic-design" && p.featured));
  renderInto("[data-featured='web-development']", DATA.filter(p => p.group === "web-development" && p.featured));

  /* ---------- Homepage compact preview (3 + 3) ---------- */
  const homePreview = document.querySelector("[data-preview='home']");
  if (homePreview) {
    const gd = DATA.filter(p => p.group === "graphic-design" && p.featured).slice(0, 3);
    const dev = DATA.filter(p => p.group === "web-development" && p.featured).slice(0, 3);
    renderInto("[data-preview='home']", [...gd, ...dev]);
  }

  /* ---------- Full filterable grid (portfolio.html) ---------- */
  const grid = document.querySelector("[data-portfolio-grid]");
  if (grid) {
    let currentGroup = "all";
    let currentCategory = "all";

    function renderGrid() {
      const list = DATA.filter(p =>
        (currentGroup === "all" || p.group === currentGroup) &&
        (currentCategory === "all" || p.category === currentCategory)
      );
      grid.innerHTML = list.map(cardHTML).join("");
      Array.from(grid.children).forEach((child, i) => child.style.setProperty("--i", i));
      grid.closest("[data-reveal]")?.classList.add("is-visible");
    }

    function renderPills() {
      const pillWrap = document.querySelector("[data-filter-pills]");
      if (!pillWrap) return;
      let cats = [];
      if (currentGroup === "all") cats = [...GD_CATS, ...DEV_CATS];
      else if (currentGroup === "graphic-design") cats = GD_CATS;
      else cats = DEV_CATS;

      const pills = [`<button class="filter-btn is-active" data-cat="all">All</button>`]
        .concat(cats.map(([slug, label]) => `<button class="filter-btn" data-cat="${slug}">${label}</button>`));
      pillWrap.innerHTML = pills.join("");
      currentCategory = "all";

      pillWrap.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          pillWrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          currentCategory = btn.dataset.cat;
          renderGrid();
        });
      });
    }

    document.querySelectorAll("[data-filter-tab]").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-filter-tab]").forEach(t => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        currentGroup = tab.dataset.filterTab;
        renderPills();
        renderGrid();
      });
    });

    renderPills();
    renderGrid();
  }

  /* ---------- Modal ---------- */
  const modal = document.querySelector(".project-modal");
  if (!modal) return;

  const galleryVariants = [
    { transform: "none", filter: "none" },
    { transform: "scaleX(-1)", filter: "none" },
    { transform: "none", filter: "hue-rotate(28deg) saturate(1.25)" }
  ];
  let galleryIndex = 0;
  let currentProject = null;

  const mImg = modal.querySelector(".project-modal__gallery-main img");
  const mDots = modal.querySelectorAll(".project-modal__gallery-dots span");
  const mCat = modal.querySelector(".project-modal__cat");
  const mTitle = modal.querySelector(".project-modal__title");
  const mOverview = modal.querySelector(".project-modal__overview");
  const mServices = modal.querySelector(".project-modal__services");
  const mTools = modal.querySelector(".project-modal__tools");
  const mLive = modal.querySelector(".project-modal__live");

  function applyGallerySlide() {
    const v = galleryVariants[galleryIndex];
    mImg.style.transform = v.transform;
    mImg.style.filter = v.filter;
    mDots.forEach((d, i) => d.classList.toggle("is-active", i === galleryIndex));
  }

  function openModal(project) {
    currentProject = project;
    galleryIndex = 0;
    mImg.src = project.image;
    mImg.alt = project.title;
    applyGallerySlide();
    mCat.textContent = project.categoryLabel;
    mTitle.textContent = project.title;
    mOverview.textContent = project.overview;
    mServices.innerHTML = project.services.map(s => `<li>${s}</li>`).join("");
    mTools.innerHTML = project.tools.map(t => `<span>${t}</span>`).join("");
    if (project.live) {
      mLive.style.display = "inline-flex";
      mLive.href = project.live;
    } else {
      mLive.style.display = "none";
    }
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  function stepGallery(dir) {
    galleryIndex = (galleryIndex + dir + galleryVariants.length) % galleryVariants.length;
    applyGallerySlide();
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".portfolio-card");
    if (!card) return;
    const project = DATA.find(p => p.id === card.dataset.id);
    if (project) openModal(project);
  });

  modal.querySelector(".project-modal__close")?.addEventListener("click", closeModal);
  modal.querySelector(".project-modal__gallery-nav.prev")?.addEventListener("click", () => stepGallery(-1));
  modal.querySelector(".project-modal__gallery-nav.next")?.addEventListener("click", () => stepGallery(1));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepGallery(-1);
    if (e.key === "ArrowRight") stepGallery(1);
  });
});
