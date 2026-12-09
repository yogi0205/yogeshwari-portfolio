const themeToggle = document.querySelector(".theme-toggle");
const sectionMenuToggle = document.querySelector(".section-menu-toggle");
const sectionMenu = document.querySelector("#section-menu");
const readingRail = document.querySelector(".reading-rail");
const railMarker = document.querySelector(".rail-marker");
const railAvatar = document.querySelector(".rail-avatar");
const profilePhoto = document.querySelector(".profile-photo");
const progressValue = document.querySelector(".progress-value");
const progressBar = document.querySelector(".reading-progress span");
const typedRole = document.querySelector(".typed-role");

railAvatar.src = profilePhoto.src;

const roles = ["JUNIOR BACKEND DEVELOPER", "REST API BUILDER", "PROBLEM SOLVER"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typedRole.textContent = roles[0];
} else {
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const typeRole = () => {
    const role = roles[roleIndex];
    typedRole.textContent = role.slice(0, characterIndex);

    if (!deleting && characterIndex === role.length) {
      deleting = true;
      window.setTimeout(typeRole, 1400);
      return;
    }

    if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    characterIndex += deleting ? -1 : 1;
    window.setTimeout(typeRole, deleting ? 38 : 75);
  };

  typeRole();
}

const projectCards = document.querySelectorAll(".project-card");

if (reduceMotion || !("IntersectionObserver" in window)) {
  projectCards.forEach((card) => card.classList.add("is-visible"));
} else {
  document.body.classList.add("project-reveal-ready");
  const projectObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  projectCards.forEach((card) => projectObserver.observe(card));
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#f4f1eb" : "#090b14");
});

sectionMenuToggle.addEventListener("click", () => {
  const isOpen = sectionMenuToggle.getAttribute("aria-expanded") === "true";
  sectionMenuToggle.setAttribute("aria-expanded", String(!isOpen));
  sectionMenuToggle.setAttribute("aria-label", isOpen ? "Open section navigation" : "Close section navigation");
  sectionMenu.hidden = isOpen;
});

sectionMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    sectionMenu.hidden = true;
    sectionMenuToggle.setAttribute("aria-expanded", "false");
    sectionMenuToggle.setAttribute("aria-label", "Open section navigation");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !sectionMenu.hidden) {
    sectionMenu.hidden = true;
    sectionMenuToggle.setAttribute("aria-expanded", "false");
    sectionMenuToggle.setAttribute("aria-label", "Open section navigation");
    sectionMenuToggle.focus();
  }
});

const updateProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
  const travelDistance = Math.max(0, readingRail.clientHeight - railMarker.offsetHeight);
  const percentage = Math.round(progress * 100);
  railMarker.style.setProperty("--marker-y", `${travelDistance * progress}px`);
  readingRail.style.setProperty("--progress-pct", `${percentage}%`);
  readingRail.setAttribute("aria-valuenow", String(percentage));
  progressValue.textContent = `${percentage}%`;
  progressBar.style.width = `${percentage}%`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
profilePhoto.addEventListener("load", updateProgress);
updateProgress();
