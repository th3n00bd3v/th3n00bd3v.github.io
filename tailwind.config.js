tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'github-dark': '#0d1117',
        'github-light': '#f5f3ff', // Lavender base
        'github-card': '#161b22',
        'github-card-light': '#ffffff',
        'github-border': 'rgba(255,255,255,0.1)',
        'github-text': '#e6edf3',
        'github-text-light': '#1e1b4b', // Darker indigo for better contrast
        'github-muted': '#8b949e',
        'github-muted-light': '#4b5563',
        'github-accent': '#8b5cf6', // Purple accent for light mode
      },
      fontFamily: { 
        sans: ['Outfit', 'sans-serif'], 
        mono: ['JetBrains Mono', 'monospace'] 
      },
    }
  }
}
