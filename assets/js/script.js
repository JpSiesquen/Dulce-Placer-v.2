const header = document.querySelector(".site-header");
const updateNavbarHeight = () => {
  document.documentElement.style.setProperty("--navbar-h", header.offsetHeight + "px");
};
updateNavbarHeight();
window.addEventListener("resize", updateNavbarHeight, { passive: true });

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const navLinks = document.querySelectorAll(".nav a");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = `#${entry.target.id}`;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === currentId;
        link.classList.toggle("is-active", isActive);
      });
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => sectionObserver.observe(section));

const brand = document.querySelector(".brand");
if (brand) {
  brand.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const clearNavActive = () => {
  if (window.scrollY < 80) {
    navLinks.forEach((link) => link.classList.remove("is-active"));
  }
};

window.addEventListener("scroll", clearNavActive, { passive: true });
clearNavActive();

if (navToggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú de navegación");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 640) closeMenu();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) closeMenu();
  });
}

const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));

if (heroSlides.length > 2) {
  let activeIndex = 0;

  const setHeroState = () => {
    const total = heroSlides.length;
    const prevIndex = (activeIndex - 1 + total) % total;
    const nextIndex = (activeIndex + 1) % total;

    heroSlides.forEach((slide, index) => {
      slide.classList.remove("is-left", "is-center", "is-right");
      if (index === activeIndex) slide.classList.add("is-center");
      if (index === prevIndex) slide.classList.add("is-left");
      if (index === nextIndex) slide.classList.add("is-right");
    });
  };

  setHeroState();

  const intervalMs = 3200;
  let heroInterval = setInterval(() => {
    activeIndex = (activeIndex + 1) % heroSlides.length;
    setHeroState();
  }, intervalMs);

  const carousel = document.querySelector(".hero-carousel");
  if (carousel) {
    carousel.addEventListener("mouseenter", () => {
      clearInterval(heroInterval);
    });

    carousel.addEventListener("mouseleave", () => {
      heroInterval = setInterval(() => {
        activeIndex = (activeIndex + 1) % heroSlides.length;
        setHeroState();
      }, intervalMs);
    });
  }
}

