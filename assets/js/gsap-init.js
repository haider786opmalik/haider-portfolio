/* =====================================================
   gsap.js — GSAP-powered flourishes (progressive enhancement)
   Loads only if window.gsap exists (script tag from cdnjs in <head>).
   The site is fully functional without it — this file only adds polish.
   Kept intentionally minimal: no per-mousemove handlers (those run on
   the main thread on every pointer event and are a common cause of
   scroll/interaction jank).
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.gsap === "undefined") return;
  const { gsap } = window;

  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  /* ---------- one-time hero load-in sequence ---------- */
  const heroTitleLines = document.querySelectorAll(".hero__title .line");
  if (heroTitleLines.length) {
    gsap.set(heroTitleLines, { yPercent: 110, opacity: 0 });
    gsap.to(heroTitleLines, {
      yPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out",
      stagger: 0.08, delay: 0.4
    });
  }
  gsap.from(".hero__eyebrow, .hero__desc, .hero__actions, .hero__meta", {
    opacity: 0, y: 18, duration: 0.7, ease: "power3.out", stagger: 0.1, delay: 0.85
  });
  gsap.from(".hero__portrait", { opacity: 0, scale: 0.9, duration: 0.9, ease: "power3.out", delay: 0.5 });

  /* ---------- scroll-scrubbed ghost-text parallax —
     desktop only, one lightweight scrub tween, guarded by matchMedia
     so it never attaches on mobile devices ---------- */
  if (window.ScrollTrigger && matchMedia("(min-width: 900px)").matches) {
    gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll(".hero__ghost, .page-hero__ghost").forEach(ghost => {
      gsap.to(ghost, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: ghost, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });
  }
});
