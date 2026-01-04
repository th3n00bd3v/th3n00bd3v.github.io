tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'github-dark': '#0d1117', 'github-light': '#ffffff',
        'github-card': '#161b22', 'github-card-light': '#f6f8fa',
        'github-border': '#30363d', 'github-border-light': '#d0d7de',
        'github-text': '#e6edf3', 'github-text-light': '#1f2328',
        'github-muted': '#8b949e', 'github-muted-light': '#65707e',
        'github-accent': '#58a6ff',
      },
      fontFamily: { sans: ['Outfit', 'Inter', 'sans-serif'] },
    }
  }
}

if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderResume();
  renderExperience();
  renderSkills();
  renderProjects();
  renderFooter();
  initThemeToggle();
  initBackToTop();
});

// Logic to invert white brand colors in light mode
function getHoverColor(hexColor) {
  const isDark = document.documentElement.classList.contains('dark');
  const color = hexColor.toUpperCase();
  const isWhite = color === '#FFFFFF' || color === '#FFF' || color === '#F6F8FA';
  return (!isDark && isWhite) ? '#000000' : hexColor;
}

function renderHeader() {
  const h = document.getElementById('main-header');
  h.innerHTML = `
    <div class="relative inline-block group mb-6">
      <img class="w-32 h-32 rounded-full border-4 border-github-border-light dark:border-github-border object-cover transition-all duration-500 group-hover:scale-105 group-hover:border-github-accent shadow-2xl" 
           src="${PORTFOLIO_DATA.profile.avatar}">
    </div>
    <h1 class="text-4xl font-bold dark:text-white mb-2 tracking-tight">${PORTFOLIO_DATA.profile.name}</h1>
    <p class="text-github-muted-light dark:text-github-muted text-lg font-light tracking-wide">${PORTFOLIO_DATA.profile.bio}</p>
  `;
}

function renderResume() {
  const container = document.getElementById('resume-link-container');
  const accent = '#58a6ff'; 
  container.innerHTML = `
    <a href="assets/sabarishiyer_resume.pdf" target="_blank" 
       onmouseover="this.style.color=getHoverColor('${accent}'); this.style.borderColor=getHoverColor('${accent}'); this.style.boxShadow='0 10px 15px -3px rgba(88,166,255,0.2)';" 
       onmouseout="this.style.color=''; this.style.borderColor=''; this.style.boxShadow='';"
       class="inline-flex items-center gap-2 px-8 py-2.5 rounded-full border border-github-border-light dark:border-github-border transition-all duration-300 font-bold text-xs uppercase tracking-widest text-github-muted-light dark:text-github-muted hover:-translate-y-1 transform">
      Resume
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
    </a>
  `;
}

function renderExperience() {
  document.getElementById('experience-container').innerHTML = PORTFOLIO_DATA.experience.map(exp => `
    <div class="mb-12 ml-8 relative text-left group">
      <span class="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full ${exp.current ? 'bg-github-accent shadow-[0_0_10px_rgba(88,166,255,0.4)]' : 'bg-github-border'} border-[3px] border-github-light dark:border-github-dark group-hover:scale-125 transition-all"></span>
      <h3 class="dark:text-white text-xl font-bold leading-tight">${exp.company} ${exp.current ? '<span class="ml-2 text-[9px] bg-github-accent/10 text-github-accent border border-github-accent/30 px-2 py-0.5 rounded uppercase font-bold">Current</span>' : ''}</h3>
      <div class="text-github-accent font-medium text-sm mt-1">${exp.role}</div>
      <div class="text-github-muted-light dark:text-github-muted text-xs mt-1 italic">${exp.period} ${exp.location ? '• ' + exp.location : ''}</div>
      ${exp.subRoles ? exp.subRoles.map(sub => `<div class="text-github-muted-light dark:text-github-muted text-[11px] mt-1 opacity-80">• ${sub}</div>`).join('') : ''}
    </div>
  `).join('');
}

function renderSkills() {
  document.getElementById('skills-container').innerHTML = PORTFOLIO_DATA.skills.map(s => `
    <div class="space-y-3">
      <h3 class="text-xs font-bold text-github-muted-light dark:text-github-muted uppercase tracking-widest ml-1">${s.category}</h3>
      <div class="flex flex-wrap gap-2">
        ${s.items.map(i => `<span class="bg-github-card-light dark:bg-github-card border border-github-border-light dark:border-github-border/50 px-3 py-1.5 rounded-lg text-sm font-medium hover:border-github-accent hover:-translate-y-0.5 transform transition-all cursor-default">${i}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  document.getElementById('projects-container').innerHTML = PORTFOLIO_DATA.projects.map(p => `
    <div class="bg-github-card-light dark:bg-github-card border border-github-border-light dark:border-github-border rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-github-accent group overflow-hidden flex flex-col shadow-lg">
      <a href="${p.url}" target="_blank" class="p-6 text-left flex flex-col h-full">
        <h3 class="font-bold dark:text-white group-hover:text-github-accent mb-2 text-lg">${p.title}</h3>
        <p class="text-github-muted-light dark:text-github-muted text-sm leading-relaxed mb-4 flex-grow">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
          ${p.tags.map(tag => `<span class="text-[10px] bg-github-light dark:bg-github-dark border border-github-border-light dark:border-github-border px-2 py-0.5 rounded text-github-accent font-bold uppercase">${tag}</span>`).join('')}
        </div>
      </a>
    </div>
  `).join('');
}

function renderFooter() {
  const footer = document.getElementById('main-footer');
  const accentColor = '#58a6ff'; // GitHub blue accent
  const tailwindColor = '#38bdf8'; // Official Tailwind blue

  const socialLinksHtml = PORTFOLIO_DATA.socials.map(s => `
    <div class="px-5 flex items-center social-link-item">
      <a href="${s.url}" target="_blank" 
         onmouseover="this.style.color=getHoverColor('${s.color}')" 
         onmouseout="this.style.color=''"
         class="text-[11px] font-bold uppercase tracking-[0.25em] text-github-muted-light dark:text-github-muted hover:-translate-y-1 hover:scale-110 transform transition-all duration-300">
        ${s.name}
      </a>
    </div>
  `).join('');

  footer.innerHTML = `
    <div class="flex flex-wrap justify-center items-center px-4 gap-y-4 sm:gap-y-0 sm:divide-x divide-github-border-light dark:divide-github-border">
      ${socialLinksHtml}
    </div>
    <div class="text-github-muted-light dark:text-github-muted text-[10px] font-light tracking-[0.2em] uppercase mt-4">
      &copy; ${new Date().getFullYear()} 
      <a href="https://github.com/th3n00bd3v" target="_blank" 
         onmouseover="this.style.color=getHoverColor('${accentColor}')" 
         onmouseout="this.style.color=''"
         class="font-bold transition-colors duration-300">th3n00bd3v</a> 
      • Built with 
      <a href="https://tailwindcss.com" target="_blank" 
         onmouseover="this.style.color=getHoverColor('${tailwindColor}')" 
         onmouseout="this.style.color=''"
         class="font-bold transition-colors duration-300">Tailwind CSS</a>
    </div>
  `;
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const dIcon = document.getElementById('theme-toggle-dark-icon');
  const lIcon = document.getElementById('theme-toggle-light-icon');
  const update = () => {
    if (document.documentElement.classList.contains('dark')) {
      lIcon.classList.remove('hidden'); dIcon.classList.add('hidden');
    } else {
      dIcon.classList.remove('hidden'); lIcon.classList.add('hidden');
    }
    renderResume(); renderFooter();
  };
  update();
  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('color-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    update();
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    window.scrollY > 400 ? btn.classList.remove('hidden') : btn.classList.add('hidden');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}