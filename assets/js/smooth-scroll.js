/* =====================================================
   smooth-scroll.js — Lenis smooth scroll (progressive enhancement)
   Falls back to native CSS smooth-scroll (already set globally)
   if the Lenis CDN script isn't present/loaded.
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- offset anchor scrolling for the fixed nav ---------- */
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 86;
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
});
