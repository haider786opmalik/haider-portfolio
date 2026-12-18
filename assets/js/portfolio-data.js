/* =====================================================
   portfolio-data.js — single source of truth for every project.
   Edit this file to add/replace real projects; portfolio-filter.js
   renders the featured strips, the filterable grid, and the modal
   entirely from this array — no HTML editing required elsewhere.
===================================================== */
window.PORTFOLIO_DATA = [
  // ---------------- GRAPHIC DESIGN ----------------
  {
    id: "aurum-mark", group: "graphic-design", category: "logo-design", categoryLabel: "Logo Design",
    title: "Aurum Mark", featured: true,
    description: "A minimal geometric mark for a boutique jewelry brand.",
    overview: "Aurum Mark needed a wordmark and icon that felt precious without being ornate. The final mark uses two overlapping circles to suggest both a ring and a coin — reading equally well as a favicon or foil-stamped on packaging.",
    services: ["Logo Design", "Brand Guidelines", "Stationery"],
    tools: ["Illustrator", "Photoshop"],
    image: "assets/images/portfolio/logo-design.webp"
  },
  {
    id: "solace-wellness", group: "graphic-design", category: "logo-design", categoryLabel: "Logo Design",
    title: "Solace Wellness Mark", featured: false,
    description: "Calm, rounded identity mark for a wellness studio.",
    overview: "Solace wanted a mark that felt calming on a storefront sign and legible at app-icon size. Soft rounded geometry and a muted palette carried that feeling across every touchpoint.",
    services: ["Logo Design", "Icon System"],
    tools: ["Illustrator", "Figma"],
    image: "assets/images/portfolio/logo-design.webp"
  },
  {
    id: "nova-studio", group: "graphic-design", category: "branding", categoryLabel: "Branding",
    title: "Nova Studio Identity", featured: true,
    description: "Full brand identity system for a design studio.",
    overview: "A complete identity system for Nova Studio — logo, color system, typography pairing, and usage guidelines — built to stay consistent whether it's on a website, a pitch deck, or a conference badge.",
    services: ["Brand Strategy", "Logo Design", "Brand Guidelines"],
    tools: ["Illustrator", "Photoshop", "Figma"],
    image: "assets/images/portfolio/branding.webp"
  },
  {
    id: "kindle-coffee", group: "graphic-design", category: "branding", categoryLabel: "Branding",
    title: "Kindle Coffee Co.", featured: false,
    description: "Warm, editorial brand system for a specialty roaster.",
    overview: "Kindle Coffee Co. needed a brand that felt hand-crafted on shelf and clean on a receipt. The system pairs a warm palette with an editorial type system used across bags, cups, and signage.",
    services: ["Brand Identity", "Packaging Direction"],
    tools: ["Illustrator", "Photoshop"],
    image: "assets/images/portfolio/branding.webp"
  },
  {
    id: "pulse-fitness", group: "graphic-design", category: "social-media", categoryLabel: "Social Media",
    title: "Pulse Fitness Kit", featured: true,
    description: "A full social template kit for a fitness brand.",
    overview: "A reusable set of Instagram post, story, and carousel templates for Pulse Fitness — designed so the in-house team could drop in new content weekly while keeping the feed cohesive.",
    services: ["Social Media Design", "Template System"],
    tools: ["Photoshop", "Canva"],
    image: "assets/images/portfolio/social-media.webp"
  },
  {
    id: "orbit-travel", group: "graphic-design", category: "social-media", categoryLabel: "Social Media",
    title: "Orbit Travel Templates", featured: false,
    description: "Story and carousel templates for a travel agency.",
    overview: "Orbit Travel wanted their destination posts to feel like a magazine spread. The template set includes a consistent grid, type treatment, and icon set for prices, dates, and itineraries.",
    services: ["Social Media Design"],
    tools: ["Photoshop", "Canva"],
    image: "assets/images/portfolio/social-media.webp"
  },
  {
    id: "cedar-co", group: "graphic-design", category: "packaging", categoryLabel: "Packaging",
    title: "Cedar & Co. Boxes", featured: true,
    description: "Shelf-ready packaging system for a home goods brand.",
    overview: "Cedar & Co. needed packaging that photographed well for unboxing videos and stood out on a shelf next to bigger competitors. The die-line and print files were built for a local box supplier from day one.",
    services: ["Packaging Design", "Print-Ready Files"],
    tools: ["Illustrator", "Photoshop"],
    image: "assets/images/portfolio/packaging.webp"
  },
  {
    id: "verdant-tea", group: "graphic-design", category: "packaging", categoryLabel: "Packaging",
    title: "Verdant Tea Co.", featured: false,
    description: "Botanical packaging system for a loose-leaf tea line.",
    overview: "A packaging system across six tea varieties, using a shared layout with color-coding per flavor so the whole line reads as a family on shelf.",
    services: ["Packaging Design", "Label System"],
    tools: ["Illustrator"],
    image: "assets/images/portfolio/packaging.webp"
  },
  {
    id: "horizon-fest", group: "graphic-design", category: "print-media", categoryLabel: "Print Media",
    title: "Horizon Fest Poster Series", featured: true,
    description: "A bold poster series for an annual music festival.",
    overview: "Three press-ready posters for Horizon Fest's main stages, designed as a set so they work individually or as a triptych when displayed together at venues.",
    services: ["Print Design", "Poster Series"],
    tools: ["Illustrator", "Photoshop"],
    image: "assets/images/portfolio/print-media.webp"
  },
  {
    id: "meridian-report", group: "graphic-design", category: "print-media", categoryLabel: "Print Media",
    title: "Meridian Annual Report", featured: false,
    description: "Editorial layout for a 40-page annual report.",
    overview: "A data-heavy annual report redesigned around a clear grid system, custom charts, and generous white space so dense financials stay readable.",
    services: ["Editorial Layout", "Data Visualization"],
    tools: ["InDesign", "Illustrator"],
    image: "assets/images/portfolio/print-media.webp"
  },
  {
    id: "lumen-cards", group: "graphic-design", category: "business-card", categoryLabel: "Business Card",
    title: "Lumen Studio Business Cards", featured: true,
    description: "Letterpress-ready business cards for a creative studio.",
    overview: "A two-sided business card system with a foil accent, designed with production-ready bleed and letterpress plates for a small print run.",
    services: ["Business Card Design", "Print Production Files"],
    tools: ["Illustrator"],
    image: "assets/images/portfolio/business-card.webp"
  },
  {
    id: "fintra-ui", group: "graphic-design", category: "ui-design", categoryLabel: "UI Design",
    title: "Fintra App Flow", featured: false,
    description: "Visual UI design for a personal finance app.",
    overview: "High-fidelity UI screens for Fintra's budgeting flow — translated from wireframes into a polished visual system with a custom chart component and accessible color contrast throughout.",
    services: ["UI Design", "Design System"],
    tools: ["Figma", "Photoshop"],
    image: "assets/images/portfolio/ui-ux.webp"
  },

  // ---------------- WEB DEVELOPMENT ----------------
  {
    id: "bloom-bakery", group: "web-development", category: "wordpress", categoryLabel: "WordPress",
    title: "Bloom Bakery Store", featured: true,
    description: "WordPress + WooCommerce build for a bakery.",
    overview: "A full WordPress rebuild for Bloom Bakery with WooCommerce for online ordering, local pickup scheduling, and a custom Elementor theme matched to their packaging brand.",
    services: ["WordPress Development", "WooCommerce Setup"],
    tools: ["WordPress", "Elementor Pro", "WooCommerce"],
    image: "assets/images/portfolio/wordpress.webp",
    live: "#"
  },
  {
    id: "terra-realty", group: "web-development", category: "wordpress", categoryLabel: "WordPress",
    title: "Terra Realty Site", featured: false,
    description: "Property listings site built on WordPress.",
    overview: "A WordPress site with a custom listings layout, filterable search, and an inquiry form wired to the agency's CRM.",
    services: ["WordPress Development", "Custom Templates"],
    tools: ["WordPress", "Elementor Pro"],
    image: "assets/images/portfolio/wordpress.webp",
    live: "#"
  },
  {
    id: "craftline-elementor", group: "web-development", category: "elementor", categoryLabel: "Elementor",
    title: "Craftline Studio Elementor Site", featured: true,
    description: "Fully custom Elementor Pro build for a studio site.",
    overview: "Built entirely in Elementor Pro with custom global widgets, theme builder templates, and dynamic content so the client can add new projects without touching code.",
    services: ["Elementor Pro Build", "Theme Builder Setup"],
    tools: ["WordPress", "Elementor Pro"],
    image: "assets/images/portfolio/elementor.webp",
    live: "#"
  },
  {
    id: "meadow-landing", group: "web-development", category: "elementor", categoryLabel: "Elementor",
    title: "Meadow & Co Elementor Landing", featured: false,
    description: "Single-page Elementor site for a product launch.",
    overview: "A fast-turnaround landing page built in Elementor with modular sections the client can rearrange for future campaigns.",
    services: ["Elementor Pro Build"],
    tools: ["WordPress", "Elementor Pro"],
    image: "assets/images/portfolio/elementor.webp",
    live: "#"
  },
  {
    id: "verve-apparel", group: "web-development", category: "woocommerce", categoryLabel: "WooCommerce",
    title: "Verve Apparel Shop", featured: true,
    description: "WooCommerce store with custom product filtering.",
    overview: "A WooCommerce build for an apparel brand with size/color variant swatches, custom filtering, and an abandoned-cart email flow.",
    services: ["WooCommerce Setup", "Custom Product Filters"],
    tools: ["WordPress", "WooCommerce", "Elementor Pro"],
    image: "assets/images/portfolio/woocommerce.webp",
    live: "#"
  },
  {
    id: "cedarwood-goods", group: "web-development", category: "woocommerce", categoryLabel: "WooCommerce",
    title: "Cedarwood Goods Store", featured: false,
    description: "WooCommerce migration for a home goods retailer.",
    overview: "Migrated an existing store to WooCommerce with zero downtime, rebuilding the checkout flow to cut cart abandonment.",
    services: ["WooCommerce Migration", "Checkout Optimization"],
    tools: ["WordPress", "WooCommerce"],
    image: "assets/images/portfolio/woocommerce.webp",
    live: "#"
  },
  {
    id: "lumen-agency", group: "web-development", category: "business-website", categoryLabel: "Business Website",
    title: "Lumen Agency Website", featured: true,
    description: "Full responsive business website for a creative agency.",
    overview: "A responsive marketing site for Lumen Agency covering services, case studies, and a lead-gen contact flow — built for a 90+ PageSpeed score from day one.",
    services: ["Website Design", "Frontend Development"],
    tools: ["HTML5", "CSS3", "JavaScript"],
    image: "assets/images/portfolio/website-design.webp",
    live: "#"
  },
  {
    id: "northline-consulting", group: "web-development", category: "business-website", categoryLabel: "Business Website",
    title: "Northline Consulting Site", featured: false,
    description: "Corporate site for a consulting firm.",
    overview: "A clean, credibility-first site for a consulting firm, with a services breakdown, team bios, and a resource library.",
    services: ["Website Design", "WordPress Development"],
    tools: ["WordPress", "Elementor Pro"],
    image: "assets/images/portfolio/business-website.webp",
    live: "#"
  },
  {
    id: "skyline-launch", group: "web-development", category: "landing-page", categoryLabel: "Landing Page",
    title: "Skyline Product Launch", featured: true,
    description: "High-conversion landing page for a product launch.",
    overview: "A single-page launch site built around one conversion goal, with a countdown, social proof section, and lightweight animation that doesn't slow the page down.",
    services: ["Landing Page Design", "Conversion Optimization"],
    tools: ["HTML5", "CSS3", "JavaScript"],
    image: "assets/images/portfolio/landing-page.webp",
    live: "#"
  },
  {
    id: "pulse-waitlist", group: "web-development", category: "landing-page", categoryLabel: "Landing Page",
    title: "Pulse App Waitlist", featured: false,
    description: "Pre-launch waitlist landing page for a mobile app.",
    overview: "A lightweight waitlist page with an email capture form and a referral counter, optimized to load in under a second.",
    services: ["Landing Page Design"],
    tools: ["HTML5", "CSS3"],
    image: "assets/images/portfolio/landing-page.webp",
    live: "#"
  },
  {
    id: "craftline-portfolio", group: "web-development", category: "portfolio-website", categoryLabel: "Portfolio Website",
    title: "Craftline Studio Portfolio", featured: true,
    description: "Portfolio website with a filterable project grid.",
    overview: "A portfolio site for a design studio with a filterable masonry grid, a lightweight case-study template, and a contact flow tuned for inbound leads.",
    services: ["Portfolio Website Design", "Frontend Development"],
    tools: ["HTML5", "CSS3", "JavaScript"],
    image: "assets/images/portfolio/portfolio-website.webp",
    live: "#"
  },
  {
    id: "orchard-folio", group: "web-development", category: "portfolio-website", categoryLabel: "Portfolio Website",
    title: "Orchard Design Folio", featured: false,
    description: "Minimal portfolio site for an independent designer.",
    overview: "A minimal, image-forward portfolio built to let the work speak first, with fast page transitions and lazy-loaded project galleries.",
    services: ["Portfolio Website Design"],
    tools: ["HTML5", "CSS3", "JavaScript"],
    image: "assets/images/portfolio/portfolio-website.webp",
    live: "#"
  }
];
