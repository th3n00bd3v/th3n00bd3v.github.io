const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle") as HTMLButtonElement | null;
const backToTop = document.getElementById("back-to-top") as HTMLButtonElement | null;
const typingTarget = document.getElementById("typing-text") as HTMLElement | null;
const mobileHeader = document.getElementById("mobile-header") as HTMLElement | null;
const heroHeader = document.getElementById("sticky-header-container") as HTMLElement | null;

const themeMeta = document.querySelector('meta[name="theme-color"]');

const updateThemeButton = () => {
  const isDark = root.classList.contains("dark");
  themeMeta?.setAttribute("content", isDark ? "#0A0A0A" : "#EDEDED");
  if (!themeBtn) return;
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
};

updateThemeButton();

themeBtn?.addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  try {
    localStorage.setItem("color-theme", isDark ? "dark" : "light");
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
  updateThemeButton();
});

const updateScrollState = () => {
  backToTop?.classList.toggle("is-visible", window.scrollY > 320);
};

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();

backToTop?.addEventListener("click", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

if (mobileHeader && heroHeader && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      mobileHeader.classList.toggle(
        "is-visible",
        !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
      );
    },
    { threshold: 0 },
  );
  observer.observe(heroHeader);
}

if (typingTarget) {
  const roles = (typingTarget.dataset.roles ?? "")
    .split("|")
    .map((role) => role.trim())
    .filter(Boolean);

  if (roles.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: number | undefined;

    const type = () => {
      if (document.hidden) return;

      const role = roles[roleIndex];

      if (!isDeleting && charIndex === role.length) {
        isDeleting = true;
        typingTarget.textContent = role;
        timer = window.setTimeout(type, 1800);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingTarget.textContent = "";
        timer = window.setTimeout(type, 450);
        return;
      }

      typingTarget.textContent = isDeleting
        ? role.substring(0, charIndex - 1)
        : role.substring(0, charIndex + 1);
      charIndex += isDeleting ? -1 : 1;

      timer = window.setTimeout(type, isDeleting ? 40 : 80);
    };

    timer = window.setTimeout(type, 800);

    document.addEventListener("visibilitychange", () => {
      window.clearTimeout(timer);
      if (!document.hidden) type();
    });
  }
}

window.requestAnimationFrame(() => {
  root.classList.remove("booting");
});
