document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderUI();
  initScrollEffects();
  startTyping();
});

function renderUI() {
  const renderMap = [
    { id: 'display-name', data: PORTFOLIO_DATA.profile.name, fn: (el, d) => el.textContent = d },
    { id: 'avatar-img', data: PORTFOLIO_DATA.profile.avatar, fn: (el, d) => el.src = d },
    { id: 'resume-link-container', fn: renderResumeLink },
    { id: 'experience-container', data: PORTFOLIO_DATA.experience, fn: renderExperience },
    { id: 'skills-container', data: PORTFOLIO_DATA.skills, fn: renderSkills },
    { id: 'projects-container', data: PORTFOLIO_DATA.projects, fn: renderProjects },
    { id: 'main-footer', fn: renderFooter }
  ];
  renderMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) item.fn(el, item.data);
  });
}

function renderResumeLink(el) {
  el.innerHTML = `
    <a href="assets/sabarishiyer_resume.pdf" target="_blank" 
       class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-card hover:border-github-accent transition-all duration-300 font-bold text-[11px] uppercase tracking-widest text-github-muted hover:-translate-y-1 transform font-mono">
      Resume
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
    </a>`;
}

function renderExperience(container, data) {
  container.innerHTML = data.map(exp => `
    <div class="mb-10 ml-8 relative text-left group">
      <span class="absolute -left-[36.5px] top-1.5 w-4 h-4 rounded-full bg-github-dark border border-github-accent shadow-sm group-hover:scale-125 transition-all"></span>
      <h3 class="dark:text-white text-xl font-bold leading-tight font-sans">${exp.company}</h3>
      <div class="text-github-accent font-medium text-sm mt-1 font-mono">${exp.role}</div>
      <div class="text-github-muted text-[10px] mt-1 font-mono uppercase tracking-widest opacity-60">${exp.period}</div>
      ${exp.subRoles ? exp.subRoles.map(sub => `<div class="text-github-muted text-[11px] mt-2 font-mono opacity-80">• ${sub}</div>`).join('') : ''}
    </div>`).join('');
}

function renderSkills(container, data) {
  container.innerHTML = data.map(s => `
    <div class="space-y-4">
      <h3 class="text-sm font-bold text-github-accent uppercase tracking-[0.3em] font-mono">${s.category}</h3>
      <div class="flex flex-wrap gap-2">
        ${s.items.map(i => `<span class="glass-card px-4 py-2 rounded-xl text-[13px] font-medium hover:scale-105 transform cursor-default font-mono transition-transform">${i}</span>`).join('')}
      </div>
    </div>`).join('');
}

function renderProjects(container, data) {
  container.innerHTML = data.map(p => `
    <div class="glass-card rounded-[2rem] transition-all duration-500 hover:-translate-y-2 group overflow-hidden flex flex-col shadow-xl border border-transparent hover:border-github-accent/20 h-full">
      <a href="${p.url}" target="_blank" class="p-8 text-left flex flex-col h-full w-full">
        <h3 class="font-bold dark:text-white group-hover:text-github-accent mb-3 text-xl transition-colors font-sans">${p.title}</h3>
        <p class="text-github-muted text-base leading-relaxed mb-6 flex-grow font-sans">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
          ${p.tags.map(tag => `<span class="text-[10px] border border-github-accent/20 px-2.5 py-1 rounded-lg text-github-accent font-mono font-bold tracking-tight uppercase">${tag}</span>`).join('')}
        </div>
      </a>
    </div>`).join('');
}

function renderFooter(footer) {
  const linksHtml = PORTFOLIO_DATA.socials.map(s => `
    <div class="px-4">
      <a href="${s.url}" target="_blank" class="text-[11px] font-bold uppercase tracking-[0.2em] text-github-muted hover:text-github-accent hover:-translate-y-1 inline-block transition-all font-mono">${s.name}</a>
    </div>`).join('');
  footer.innerHTML = `
    <div class="flex flex-wrap justify-center items-center gap-y-4 divide-x divide-github-accent/10">${linksHtml}</div>
    <div class="text-github-muted text-[10px] font-light tracking-[0.2em] uppercase mt-6 font-mono opacity-50">&copy; ${new Date().getFullYear()} th3n00bd3v • Operational</div>`;
}

function initScrollEffects() {
  const header = document.getElementById('sticky-header-container');
  const btt = document.getElementById('back-to-top');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        header.classList.toggle('header-shrunk', y > 80);
        if (btt) btt.classList.toggle('hidden', y < 400);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const updateIcons = () => {
    const isDark = root.classList.contains('dark');
    document.getElementById('theme-toggle-light-icon').classList.toggle('hidden', !isDark);
    document.getElementById('theme-toggle-dark-icon').classList.toggle('hidden', isDark);
  };
  if (localStorage.getItem('color-theme') === 'dark' || (!localStorage.getItem('color-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.classList.add('dark');
  }
  updateIcons();
  btn?.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('color-theme', root.classList.contains('dark') ? 'dark' : 'light');
    updateIcons();
  });
}

function startTyping() {
  const target = document.getElementById('typing-text');
  if(!target) return;
  const roles = PORTFOLIO_DATA.profile.bioRoles;
  let roleIdx = 0, charIdx = 0, isDeleting = false;
  function type() {
    const currentRole = roles[roleIdx];
    target.textContent = isDeleting ? currentRole.substring(0, charIdx - 1) : currentRole.substring(0, charIdx + 1);
    charIdx = isDeleting ? charIdx - 1 : charIdx + 1;
    let typeSpeed = isDeleting ? 40 : 80;
    if (!isDeleting && charIdx === currentRole.length) { typeSpeed = 2000; isDeleting = true; }
    else if (isDeleting && charIdx === 0) { isDeleting = false; roleIdx = (roleIdx + 1) % roles.length; typeSpeed = 500; }
    setTimeout(type, typeSpeed);
  }
  type();
}
