function initScrollEffects() {
  const header = document.getElementById("sticky-header-container");
  const backToTop = document.getElementById("back-to-top");
  let hideButtonTimeout;

  const updateScrollState = () => {
    const scrollY = window.scrollY;

    if (!backToTop) return;

    clearTimeout(hideButtonTimeout);

    if (scrollY > 320) {
      backToTop.classList.remove("hidden", "opacity-0", "pointer-events-none");
      backToTop.classList.add("flex", "opacity-100", "pointer-events-auto");
      return;
    }

    backToTop.classList.add("opacity-0", "pointer-events-none");
    backToTop.classList.remove("opacity-100", "pointer-events-auto");
    hideButtonTimeout = window.setTimeout(() => {
      if (window.scrollY <= 320) backToTop.classList.add("hidden");
    }, 220);
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState);
  updateScrollState();

  backToTop?.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initTheme() {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const lightIcon = document.getElementById("theme-toggle-light-icon");
  const darkIcon = document.getElementById("theme-toggle-dark-icon");

  const updateIcons = () => {
    const isDark = root.classList.contains("dark");
    lightIcon?.classList.toggle("hidden", !isDark);
    darkIcon?.classList.toggle("hidden", isDark);
    themeBtn?.setAttribute("aria-pressed", String(isDark));
    themeBtn?.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  };

  updateIcons();

  themeBtn?.addEventListener("click", () => {
    root.classList.toggle("dark");
    try {
      localStorage.setItem("color-theme", root.classList.contains("dark") ? "dark" : "light");
    } catch (error) {
      // Ignore storage failures in restricted browsing contexts.
    }
    updateIcons();
  });
}

function startTyping() {
  const target = document.getElementById("typing-text");
  if (!target) return;

  const roles = PORTFOLIO_DATA?.profile?.bioRoles ?? [];
  if (roles.length === 0) {
    target.textContent = "";
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  const type = () => {
    const currentRole = roles[roleIdx];
    const nextText = isDeleting
      ? currentRole.substring(0, charIdx - 1)
      : currentRole.substring(0, charIdx + 1);

    target.textContent = nextText;
    charIdx = isDeleting ? charIdx - 1 : charIdx + 1;

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentRole.length) {
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typeSpeed = 450;
    }

    window.setTimeout(type, typeSpeed);
  };

  type();
}

function finishBoot() {
  window.requestAnimationFrame(() => {
    document.documentElement.classList.remove("booting");
  });
}