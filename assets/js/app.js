/* =====================================================
   app.js — core site behavior (framework-independent, perf-first)
===================================================== */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- page loader ---------- */
  const loader = document.querySelector(".loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("is-hidden"), 250);
    });
    setTimeout(() => loader.classList.add("is-hidden"), 1800);
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- custom cursor (desktop only, CSS-transition driven —
     no requestAnimationFrame loop; position set directly per event) ---------- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.append(dot, ring);
    window.addEventListener("mousemove", e => {
      const t = `translate3d(${e.clientX}px,${e.clientY}px,0) translate3d(-50%,-50%,0)`;
      dot.style.transform = t;
      ring.style.transform = t;
    }, { passive: true });
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, .hover-lift, .portfolio-card, .cat-card")) ring.classList.add("is-active");
    }, { passive: true });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, .hover-lift, .portfolio-card, .cat-card")) ring.classList.remove("is-active");
    }, { passive: true });
  }

  /* ---------- nav: scrolled state ---------- */
  const nav = document.querySelector(".nav");
  let navTicking = false;
  const setNavState = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 30);
    navTicking = false;
  };
  setNavState();
  window.addEventListener("scroll", () => {
    if (!navTicking) { requestAnimationFrame(setNavState); navTicking = true; }
  }, { passive: true });

  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__links a, .nav__mobile a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) a.classList.add("is-active");
  });

  /* ---------- mobile nav toggle ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const mobileMenu = document.querySelector(".nav__mobile");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("is-open");
      mobileMenu.classList.toggle("is-open");
      document.body.style.overflow = mobileMenu.classList.contains("is-open") ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      toggle.classList.remove("is-open");
      mobileMenu.classList.remove("is-open");
      document.body.style.overflow = "";
    }));
  }

  /* ---------- back to top ---------- */
  const backTop = document.querySelector(".back-to-top");
  if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- scroll reveal: one observer entry per SECTION/CONTAINER,
     not per card. Children stagger via CSS using --i (set once here). ---------- */
  const revealContainers = document.querySelectorAll("[data-reveal]");
  revealContainers.forEach(el => {
    Array.from(el.children).forEach((child, i) => child.style.setProperty("--i", i));
  });
  if ("IntersectionObserver" in window && revealContainers.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealContainers.forEach(el => io.observe(el));
  } else {
    revealContainers.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const dur = 1300;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => cIo.observe(c));
  }

  /* ---------- skill progress bars ---------- */
  const skillBars = document.querySelectorAll(".skill-bar__fill");
  if (skillBars.length) {
    const sIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.value + "%";
          sIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillBars.forEach(b => sIo.observe(b));
  }

  /* ---------- timeline reveal ---------- */
  const timelineItems = document.querySelectorAll(".timeline-item");
  if (timelineItems.length) {
    const tIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.35 });
    timelineItems.forEach(t => tIo.observe(t));
  }

  /* ---------- testimonial slider ---------- */
  const track = document.querySelector(".testi-track");
  if (track) {
    const slides = track.querySelectorAll(".testi-slide");
    const dotsWrap = document.querySelector(".testi-dots");
    let idx = 0, timer;
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      if (i === 0) b.classList.add("is-active");
      b.addEventListener("click", () => go(i));
      dotsWrap.appendChild(b);
    });
    const dots = dotsWrap.querySelectorAll("button");
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translate3d(-${idx * 100}%,0,0)`;
      dots.forEach((d, di) => d.classList.toggle("is-active", di === idx));
      restart();
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(() => go(idx + 1), 5500);
    }
    restart();
  }

  /* ---------- contact form (static demo submit) ---------- */
  const form = document.querySelector(".contact-form");
  if (form) {
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      const original = btn.textContent;
      btn.textContent = "Sending...";
      btn.disabled = true;
      setTimeout(() => {
        status.textContent = "Thanks — your message has been noted. I'll reply within 24 hours.";
        status.classList.add("ok");
        form.reset();
        btn.textContent = original;
        btn.disabled = false;
      }, 900);
    });
  }
});
