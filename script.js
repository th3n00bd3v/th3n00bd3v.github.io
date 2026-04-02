document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderUI();
  initScrollEffects();
  startTyping();
  finishBoot();
});

function renderUI() {
  const profile = PORTFOLIO_DATA.profile;
  const renderMap = [
    {
      id: "display-name",
      data: profile.name,
      fn: (el, value) => {
        el.textContent = value;
      }
    },
    {
      id: "avatar-img",
      data: profile,
      fn: (el, value) => {
        el.src = value.avatar;
        el.alt = `${value.name} avatar`;
      }
    },
    {
      id: "role-summary",
      data: profile.bioRoles,
      fn: (el, roles) => {
        el.textContent = roles.join(", ");
      }
    },
    { id: "experience-container", data: PORTFOLIO_DATA.experience, fn: renderExperience },
    { id: "skills-container", data: PORTFOLIO_DATA.skills, fn: renderSkills },
    { id: "projects-container", data: PORTFOLIO_DATA.projects, fn: renderProjects },
    {
      id: "connect-container",
      data: { resume: PORTFOLIO_DATA.resume, socials: PORTFOLIO_DATA.socials },
      fn: renderConnect
    },
    { id: "main-footer", fn: renderFooter }
  ];

  renderMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) item.fn(el, item.data);
  });
}

function renderExperience(container, data) {
  container.innerHTML = data
    .map(
      exp => `
        <article class="timeline-item ${exp.current ? "is-current" : ""}">
          <div class="timeline-marker" aria-hidden="true"><span></span></div>
          <div class="timeline-card surface-panel">
            <div class="timeline-meta">
              <p class="timeline-period">${exp.period}</p>
              ${exp.current ? '<span class="timeline-badge">Current</span>' : ""}
            </div>
            <h3 class="timeline-company">${exp.company}</h3>
            <p class="timeline-role">${exp.role}</p>
            ${exp.location ? `<p class="timeline-location">${exp.location}</p>` : ""}
            ${
              exp.subRoles?.length
                ? `<div class="timeline-subroles">${exp.subRoles
                    .map(subRole => `<span class="timeline-subrole">${subRole}</span>`)
                    .join("")}</div>`
                : ""
            }
          </div>
        </article>
      `
    )
    .join("");
}

function renderSkills(container, data) {
  container.innerHTML = `
    <div class="skills-table surface-panel">
      <div class="skills-table-head">
        <div>Category</div>
        <div>Skills</div>
        <div>Tools</div>
      </div>
      ${data
        .map(
          item => `
            <div class="skills-table-row">
              <div class="skills-table-category">
                <p class="skill-category-label">${item.category}</p>
              </div>
              <div class="skill-pill-grid">
                ${item.skills.map(skill => `<span class="skill-pill">${skill}</span>`).join("")}
              </div>
              <div class="skill-pill-grid">
                ${item.tools.map(tool => `<span class="skill-pill">${tool}</span>`).join("")}
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderProjects(container, data) {
  container.innerHTML = data
    .map(
      (project, index) => `
        <article class="project-card surface-panel glass-card">
          <div class="project-topline">
            <p class="project-index">Project 0${index + 1}</p>
            <p class="project-state">Live</p>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.desc}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}
          </div>
          <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link">
            <span>Open Project</span>
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      `
    )
    .join("");
}

function renderConnect(container, data) {
  const groups = ["Social", "Repos", "Email"];

  container.innerHTML = `
    <div class="connect-resume-row">
      <a href="${data.resume.url}" target="_blank" rel="noopener noreferrer" class="connect-link resume-pill">
        <span>${data.resume.label}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div class="connect-shell surface-panel">
      ${groups
        .map(group => {
          const items = data.socials.filter(item => item.group === group);

          return `
            <div class="connect-row">
              <p class="connect-label">${group}</p>
              <div class="connect-links">
                ${items
                  .map(
                    item => `
                      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="connect-link">
                        <span>${item.name}</span>
                      </a>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderFooter(footer) {
  footer.innerHTML = `
    <div class="footer-inner">
      <p class="footer-copy">&copy; ${new Date().getFullYear()} th3n00bd3v</p>
      <p class="footer-note">Portfolio</p>
    </div>
  `;
}

function initScrollEffects() {
  const header = document.getElementById("sticky-header-container");
  const backToTop = document.getElementById("back-to-top");
  let hideButtonTimeout;

  const updateScrollState = () => {
    const scrollY = window.scrollY;
    header?.classList.toggle("header-shrunk", scrollY > 32);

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

  if (
    localStorage.getItem("color-theme") === "dark" ||
    (!localStorage.getItem("color-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  updateIcons();

  themeBtn?.addEventListener("click", () => {
    root.classList.toggle("dark");
    localStorage.setItem("color-theme", root.classList.contains("dark") ? "dark" : "light");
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
