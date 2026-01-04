// 1. Tailwind Configuration
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'github-dark': '#0d1117',
        'github-light': '#ffffff',
        'github-card': '#161b22',
        'github-card-light': '#f6f8fa',
        'github-hover': '#1e2631',
        'github-border': '#30363d',
        'github-border-light': '#d0d7de',
        'github-text': '#e6edf3',
        'github-text-light': '#1f2328',
        'github-muted': '#8b949e',
        'github-muted-light': '#65707e',
        'github-accent': '#58a6ff',
      },
      fontFamily: { sans: ['Outfit', 'Inter', 'sans-serif'] },
    }
  }
}

// 2. Theme Management (Immediate Execution)
const applyTheme = () => {
  if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};
applyTheme();

// 3. Render Engine
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderExperience();
  renderSkills();
  renderProjects();
  renderSocials();
  renderFooter();
  initThemeToggle();
});

function renderHeader() {
  const header = document.getElementById('main-header');
  header.innerHTML = `
    <div class="relative inline-block group">
      <img class="block mx-auto mb-6 w-32 h-32 rounded-full border-4 border-github-border-light dark:border-github-border object-cover transition-all duration-500 group-hover:scale-105 group-hover:border-github-accent shadow-2xl" 
           src="${PORTFOLIO_DATA.profile.avatar}" alt="Avatar">
    </div>
    <h1 class="text-4xl font-bold dark:text-white mb-2 tracking-tight">${PORTFOLIO_DATA.profile.name}</h1>
    <p class="text-github-muted-light dark:text-github-muted text-lg font-light tracking-wide">${PORTFOLIO_DATA.profile.bio}</p>
  `;
}

function renderExperience() {
  const container = document.getElementById('experience-container');
  container.innerHTML = PORTFOLIO_DATA.experience.map(exp => `
    <div class="mb-12 ml-8 relative group text-left">
      <span class="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full ${exp.current ? 'bg-github-accent shadow-[0_0_10px_rgba(88,166,255,0.4)]' : 'bg-github-border'} border-[3px] border-github-light dark:border-github-dark group-hover:scale-125 transition-all"></span>
      <h3 class="dark:text-white text-xl font-bold leading-tight flex items-center gap-2">
        ${exp.company}
        ${exp.current ? '<span class="text-[9px] bg-github-accent/10 text-github-accent border border-github-accent/30 px-2 py-0.5 rounded-md uppercase tracking-widest font-bold">Current</span>' : ''}
      </h3>
      <div class="text-github-accent font-medium text-sm mt-1">${exp.role}</div>
      <div class="text-github-muted-light dark:text-github-muted text-xs mt-1 italic">${exp.period} ${exp.location ? '• ' + exp.location : ''}</div>
      ${exp.subRoles ? exp.subRoles.map(sub => `<div class="text-github-muted-light dark:text-github-muted text-[11px] mt-1 opacity-80 font-light">• ${sub}</div>`).join('') : ''}
    </div>
  `).join('');
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  container.innerHTML = PORTFOLIO_DATA.skills.map(skill => `
    <div class="space-y-3">
      <h3 class="text-xs font-bold text-github-muted-light dark:text-github-muted uppercase tracking-widest ml-1">${skill.category}</h3>
      <div class="flex flex-wrap gap-2">
        ${skill.items.map(item => `<span class="bg-github-card-light dark:bg-github-card border border-github-border-light dark:border-github-border/50 px-3 py-1.5 rounded-lg text-sm font-medium hover:border-github-accent transition-all cursor-default">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  container.innerHTML = PORTFOLIO_DATA.projects.map(p => `
    <div class="bg-github-card-light dark:bg-github-card border border-github-border-light dark:border-github-border rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-github-accent group overflow-hidden flex flex-col shadow-lg">
      <a href="${p.url}" target="_blank" class="p-6 text-left flex flex-col h-full">
        <h3 class="font-bold dark:text-white group-hover:text-github-accent transition-colors mb-2 text-lg">${p.title}</h3>
        <p class="text-github-muted-light dark:text-github-muted text-sm leading-relaxed mb-4 flex-grow">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
          ${p.tags.map(tag => `<span class="text-[10px] bg-github-light dark:bg-github-dark border border-github-border-light dark:border-github-border px-2 py-0.5 rounded text-github-accent font-bold uppercase">${tag}</span>`).join('')}
        </div>
      </a>
    </div>
  `).join('');
}

function renderSocials() {
  const container = document.getElementById('socials-container');
  container.className = "flex flex-wrap justify-center gap-8 max-w-[800px] mx-auto px-2";
  
  container.innerHTML = PORTFOLIO_DATA.socials.map(s => `
    <a href="${s.url}" 
       target="_blank" 
       title="${s.name}"
       class="transition-all duration-300 transform hover:-translate-y-2 hover:scale-125"
       style="filter: drop-shadow(0 0 0 transparent);"
       onmouseover="this.style.filter='drop-shadow(0 0 8px ${s.color || '#58a6ff'})'"
       onmouseout="this.style.filter='none'">
      <img class="w-7 h-7 object-contain ${s.invert ? 'dark:invert-0 invert' : ''}" 
           src="images/icons/${s.icon}" 
           alt="${s.name}">
    </a>
  `).join('');
}

function renderFooter() {
  document.getElementById('main-footer').innerHTML = `
    &copy; ${new Date().getFullYear()} <a href="https://github.com/th3n00bd3v" target="_blank" class="text-github-accent hover:text-github-accent/80 transition-colors">th3n00bd3v</a> • Built with <a href="https://tailwindcss.com" target="_blank" class="text-github-accent hover:text-github-accent/80 transition-colors">Tailwind CSS</a>
  `;
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const darkIcon = document.getElementById('theme-toggle-dark-icon');
  const lightIcon = document.getElementById('theme-toggle-light-icon');

  const updateIcons = () => {
    if (document.documentElement.classList.contains('dark')) {
      lightIcon.classList.remove('hidden');
      darkIcon.classList.add('hidden');
    } else {
      darkIcon.classList.remove('hidden');
      lightIcon.classList.add('hidden');
    }
  };
  updateIcons();

  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('color-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    updateIcons();
  });
}