const PROJECTS_PER_PAGE = 4;
let currentProjectPage = 1;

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
  container.className = "experience-grid";
  container.replaceChildren();

  data.forEach(exp => {
    const article = document.createElement("article");
    article.className = `project-card surface-panel experience-card${exp.current ? " is-current" : ""}`;

    const company = document.createElement("h3");
    company.className = "project-title";
    company.textContent = exp.location ? `${exp.company ?? ""}, ${exp.location}` : exp.company ?? "";

    if (exp.current) {
      const badge = document.createElement("span");
      badge.className = "timeline-badge";
      badge.textContent = "Current";
      article.appendChild(badge);
    }

    article.appendChild(company);

    const roleLines =
      Array.isArray(exp.subRoles) && exp.subRoles.length > 0
        ? exp.subRoles
        : [`${exp.role ?? ""}${exp.period ? ` (${exp.period})` : ""}`];

    roleLines.forEach(line => {
      const role = document.createElement("p");
      role.className = "project-desc";
      role.textContent = line;
      article.appendChild(role);
    });

    container.appendChild(article);
  });
}

function renderSkills(container, data) {
  container.replaceChildren();

  const table = document.createElement("table");
  table.className = "skills-table surface-panel";

  const thead = document.createElement("thead");
  thead.className = "skills-table-head";
  const headRow = document.createElement("tr");
  ["Category", "Skills", "Tools"].forEach(text => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = text;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  data.forEach(item => {
    const row = document.createElement("tr");
    row.className = "skills-table-row";

    const categoryCell = document.createElement("td");
    categoryCell.className = "skills-table-category";
    const categoryLabel = document.createElement("p");
    categoryLabel.className = "skill-category-label";
    categoryLabel.textContent = item.category ?? "";
    categoryCell.appendChild(categoryLabel);

    const skillsCell = document.createElement("td");
    const skillsList = document.createElement("div");
    skillsList.className = "skill-pill-grid";
    (item.skills ?? []).forEach(skill => {
      const pill = document.createElement("span");
      pill.className = "skill-pill";
      pill.textContent = skill;
      skillsList.appendChild(pill);
    });
    skillsCell.appendChild(skillsList);

    const toolsCell = document.createElement("td");
    const toolsList = document.createElement("div");
    toolsList.className = "skill-pill-grid";
    (item.tools ?? []).forEach(tool => {
      const pill = document.createElement("span");
      pill.className = "skill-pill";
      pill.textContent = tool;
      toolsList.appendChild(pill);
    });
    toolsCell.appendChild(toolsList);

    row.append(categoryCell, skillsCell, toolsCell);
    tbody.appendChild(row);
  });

  table.append(thead, tbody);
  container.appendChild(table);
}

function renderProjects(container, data) {
  container.replaceChildren();
  const totalPages = Math.max(1, Math.ceil(data.length / PROJECTS_PER_PAGE));
  currentProjectPage = Math.min(currentProjectPage, totalPages);
  currentProjectPage = Math.max(1, currentProjectPage);

  const start = (currentProjectPage - 1) * PROJECTS_PER_PAGE;
  const projectsToRender = data.slice(start, start + PROJECTS_PER_PAGE);

  projectsToRender.forEach(project => {
    const article = document.createElement("a");
    article.className = "project-card surface-panel project-card-link";
    article.href = project.url ?? "#";
    article.target = "_blank";
    article.rel = "noopener noreferrer";
    article.setAttribute("aria-label", `${project.title ?? "Project"} (opens in a new tab)`);

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title ?? "";

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.desc ?? "";

    const tags = document.createElement("div");
    tags.className = "project-tags";
    (project.tags ?? []).forEach(tag => {
      const tagEl = document.createElement("span");
      tagEl.className = "project-tag";
      tagEl.textContent = tag;
      tags.appendChild(tagEl);
    });

    const linkIcon = document.createElement("span");
    linkIcon.className = "project-link";
    linkIcon.setAttribute("aria-hidden", "true");
    linkIcon.textContent = "↗";

    article.append(title, desc, tags, linkIcon);
    container.appendChild(article);
  });

  const controls = document.createElement("div");
  controls.className = "project-pagination";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "project-page-btn";
  prevBtn.setAttribute("aria-label", "Previous projects page");
  prevBtn.textContent = "←";
  prevBtn.disabled = currentProjectPage === 1;
  prevBtn.addEventListener("click", () => {
    if (currentProjectPage === 1) return;
    currentProjectPage -= 1;
    renderProjects(container, data);
  });

  const pageStatus = document.createElement("p");
  pageStatus.className = "project-page-status";
  pageStatus.setAttribute("aria-live", "polite");
  pageStatus.textContent = `${currentProjectPage} out of ${totalPages}`;

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "project-page-btn";
  nextBtn.setAttribute("aria-label", "Next projects page");
  nextBtn.textContent = "→";
  nextBtn.disabled = currentProjectPage === totalPages;
  nextBtn.addEventListener("click", () => {
    if (currentProjectPage === totalPages) return;
    currentProjectPage += 1;
    renderProjects(container, data);
  });

  controls.append(prevBtn, pageStatus, nextBtn);
  container.appendChild(controls);
}

function renderConnect(container, data) {
  const groups = [
    { label: "Social", aliases: ["Social"] },
    { label: "Repos", aliases: ["Repos", "Repository", "Repositories"] },
    { label: "Email", aliases: ["Email"] }
  ];

  container.replaceChildren();

  const resumeRow = document.createElement("div");
  resumeRow.className = "connect-resume-row";
  const resumeLink = document.createElement("a");
  resumeLink.className = "connect-link resume-pill";
  resumeLink.href = data.resume?.url ?? "#";
  resumeLink.target = "_blank";
  resumeLink.rel = "noopener noreferrer";
  resumeLink.setAttribute("aria-label", `${data.resume?.label ?? "Resume"} (opens in a new tab)`);
  const resumeText = document.createElement("span");
  resumeText.textContent = data.resume?.label ?? "Resume";
  const resumeIcon = document.createElement("span");
  resumeIcon.setAttribute("aria-hidden", "true");
  resumeIcon.textContent = "↗";
  resumeLink.append(resumeText, resumeIcon);
  resumeRow.appendChild(resumeLink);

  const shell = document.createElement("div");
  shell.className = "connect-shell surface-panel";

  groups.forEach(group => {
    const items = (data.socials ?? []).filter(item => group.aliases.includes(item.group));
    if (items.length === 0) return;

    const row = document.createElement("div");
    row.className = "connect-row";

    const label = document.createElement("p");
    label.className = "connect-label";
    label.textContent = group.label;

    const links = document.createElement("div");
    links.className = "connect-links";

    items.forEach(item => {
      const link = document.createElement("a");
      link.className = "connect-link";
      link.href = item.url ?? "#";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${item.name ?? "Link"} (opens in a new tab)`);

      const text = document.createElement("span");
      text.textContent = item.name ?? "Link";
      link.appendChild(text);
      links.appendChild(link);
    });

    row.append(label, links);
    shell.appendChild(row);
  });

  container.append(resumeRow, shell);
}

function renderFooter(footer) {
  footer.innerHTML = `
    <div class="footer-inner">
      <p class="footer-copy">&copy; ${new Date().getFullYear()} th3n00bd3v</p>
    </div>
  `;
}