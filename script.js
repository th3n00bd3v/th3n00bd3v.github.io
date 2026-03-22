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
    { id: 'experience-container', data: PORTFOLIO_DATA.experience, fn: renderExperience },
    { id: 'skills-container', data: PORTFOLIO_DATA.skills, fn: renderSkills },
    { id: 'projects-container', data: PORTFOLIO_DATA.projects, fn: renderProjects },
    { id: 'connect-container', data: PORTFOLIO_DATA.socials, fn: renderConnect },
    { id: 'main-footer', fn: renderFooter }
  ];
  renderMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) item.fn(el, item.data);
  });
}

function renderConnect(container, data) {
  const categories = [
    { label: "Socials", items: data.filter(s => ['LinkedIn', 'X', 'Reddit', 'Letterboxd', 'VSCO', 'Dev.to'].includes(s.name)) },
    { label: "Repos", items: data.filter(s => ['GitHub', 'GitLab'].includes(s.name)) },
    { label: "Email", items: data.filter(s => ['Proton', 'Gmail'].includes(s.name)) }
  ];

  container.innerHTML = `
    <div class="mb-10 flex justify-center sm:justify-start">
      <a href="assets/sabarishiyer_resume.pdf" target="_blank" class="skill-pill glass-card px-8 py-3 rounded-2xl text-sm font-bold border-github-accent/30 shadow-lg shadow-github-accent/5">RESUME</a>
    </div>
    <div class="space-y-10">
      ${categories.map(cat => `
        <div class="space-y-4">
          <h3 class="text-[11px] font-bold text-github-accent uppercase tracking-[0.3em] font-mono opacity-70">${cat.label}</h3>
          <div class="flex flex-wrap gap-3">
            ${cat.items.map(i => `<a href="${i.url}" target="_blank" class="skill-pill glass-card px-5 py-2.5 rounded-xl text-[13px] font-medium hover:scale-105 transform font-mono transition-all">${i.name}</a>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>`;
}

function renderExperience(container, data) {
  container.innerHTML = data.map(exp => `
    <div class="mb-10 ml-8 relative text-left group">
      <span class="absolute -left-[36.5px] top-1.5 w-4 h-4 rounded-full bg-github-dark border border-github-accent shadow-sm group-hover:scale-125 transition-all"></span>
      <h3 class="dark:text-white text-xl font-bold font-sans">${exp.company}</h3>
      <div class="text-github-accent font-medium text-sm mt-1 font-mono">${exp.role}</div>
      <div class="text-github-muted text-[10px] mt-1 font-mono uppercase tracking-widest opacity-60">${exp.period}</div>
      ${exp.subRoles ? exp.subRoles.map(sub => `<div class="text-github-muted text-[11px] mt-2 font-mono opacity-80">• ${sub}</div>`).join('') : ''}
    </div>`).join('');
}

function renderSkills(container, data) {
  container.innerHTML = data.map(s => `
    <div class="space-y-4">
      <h3 class="text-sm font-bold text-github-accent uppercase tracking-[0.3em] font-mono">${s.category}</h3>
      <div class="flex flex-wrap gap-2">${s.items.map(i => `<span class="skill-pill glass-card px-4 py-2 rounded-xl text-[13px] font-medium hover:scale-105 transform font-mono transition-all">${i}</span>`).join('')}</div>
    </div>`).join('');
}

function renderProjects(container, data) {
  container.innerHTML = data.map(p => `
    <div class="glass-card rounded-[2rem] transition-all duration-500 hover:-translate-y-2 group overflow-hidden flex flex-col shadow-xl border border-transparent hover:border-github-accent/20 h-full">
      <a href="${p.url}" target="_blank" class="p-8 text-left flex flex-col h-full w-full cursor-pointer">
        <h3 class="font-bold dark:text-white group-hover:text-github-accent mb-3 text-xl font-sans">${p.title}</h3>
        <p class="text-github-muted text-base leading-relaxed mb-6 flex-grow font-sans">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
          ${p.tags.map(tag => `<span class="skill-pill text-[10px] px-2.5 py-1.5 rounded-lg font-mono font-bold tracking-tight uppercase">${tag}</span>`).join('')}
        </div>
      </a>
    </div>`).join('');
}

function renderFooter(footer) {
  footer.innerHTML = `<div class="text-github-muted text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">&copy; ${new Date().getFullYear()} th3n00bd3v <span class="mx-2">•</span> <span class="text-github-accent font-bold">Operational</span></div>`;
}

function initScrollEffects() {
  const header = document.getElementById('sticky-header-container');
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('header-shrunk', y > 80);
    if (btt) {
      if (y > 400) {
        btt.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
        btt.classList.add('flex', 'opacity-100', 'pointer-events-auto');
      } else {
        btt.classList.add('opacity-0', 'pointer-events-none');
        btt.classList.remove('opacity-100', 'pointer-events-auto');
        setTimeout(() => { if (window.scrollY <= 400) btt.classList.add('hidden'); }, 300);
      }
    }
  }, { passive: true });
  btt?.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

function initTheme() {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const lightIcon = document.getElementById('theme-toggle-light-icon');
  const darkIcon = document.getElementById('theme-toggle-dark-icon');
  const updateIcons = () => {
    const isDark = root.classList.contains('dark');
    lightIcon.classList.toggle('hidden', !isDark);
    darkIcon.classList.toggle('hidden', isDark);
  };
  if (localStorage.getItem('color-theme') === 'dark' || (!localStorage.getItem('color-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.classList.add('dark');
  } else { root.classList.remove('dark'); }
  updateIcons();
  themeBtn?.addEventListener('click', () => {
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
