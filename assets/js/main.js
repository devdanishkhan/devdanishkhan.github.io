/* =========================================================
   CONFIG: edit your links here, they update across the site.
   Any value that still contains "YOUR_" is hidden or skipped.
   ========================================================= */
const CONFIG = {
  githubUser: "devdanishkhan",
  linkedin: "YOUR_LINKEDIN_URL",            // e.g. https://www.linkedin.com/in/your-id/
  upwork: "https://www.upwork.com/freelancers/~01fcdacb63e59a7baa",        // e.g. https://www.upwork.com/freelancers/~0123...
  upworkDeploy: "https://www.upwork.com/services/product/development-it-i-will-deploy-your-laravel-or-django-app-on-aws-ec2-with-rds-s3-and-ssl-2130288854543469459",
  upworkBugfix: "https://www.upwork.com/services/product/development-it-your-laravel-app-s-bugs-fixed-and-its-speed-and-performance-improved-2130295084589933022",
  email: "danishkhan11506@gmail.com",
  phone: "+91 7024536530",
};

const isSet = (v) => v && !String(v).includes("YOUR_");
const digits = CONFIG.phone.replace(/\D/g, "");

const LINKS = {
  github: `https://github.com/${CONFIG.githubUser}`,
  linkedin: CONFIG.linkedin,
  upwork: CONFIG.upwork,
  upworkDeploy: isSet(CONFIG.upworkDeploy) ? CONFIG.upworkDeploy : CONFIG.upwork,
  upworkBugfix: isSet(CONFIG.upworkBugfix) ? CONFIG.upworkBugfix : CONFIG.upwork,
  email: `mailto:${CONFIG.email}`,
  whatsapp: `https://wa.me/${digits}`,
  phone: `tel:+${digits}`,
};

// Fill links. Upwork buttons fall back to the contact section until the URL is set.
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const url = LINKS[key];
  if (isSet(url)) {
    el.href = url;
  } else if (key.startsWith("upwork")) {
    el.href = "#contact";
    el.removeAttribute("target");
  } else {
    el.style.display = "none"; // e.g. LinkedIn before you add it
  }
});

// Fill text values
const TEXT = { email: CONFIG.email, phone: CONFIG.phone, githubUser: `@${CONFIG.githubUser}` };
document.querySelectorAll("[data-text]").forEach((el) => (el.textContent = TEXT[el.dataset.text] || ""));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Duplicate marquee items for a seamless loop
const track = document.getElementById("track");
track.innerHTML += track.innerHTML;

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ?static: show everything at once (handy for screenshots)
if (new URLSearchParams(location.search).has("static")) {
  document.documentElement.classList.add("static");
  document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
}

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

// Count-up numbers
const counter = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const end = +el.dataset.count;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counter.unobserve(el);
    }),
  { threshold: 0.5 }
);
if (!document.documentElement.classList.contains("static")) {
  document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));
}

// Highlight the active nav link
const sections = [...document.querySelectorAll("main section[id]")];
const navMap = new Map([...navLinks.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("active"));
      navMap.get(e.target.id)?.classList.add("active");
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

