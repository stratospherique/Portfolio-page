export const SKILLS = [
  {
    group: 'Backend & Rails Ecosystem',
    items: ['Ruby on Rails', 'Ruby', 'REST APIs', 'MVC & Service Objects', 'Sidekiq', 'RSpec', 'Minitest'],
  },
  {
    group: 'Data & Performance',
    items: ['PostgreSQL (Indexing & Query Tuning)', 'Redis (Caching & Queues)', 'MySQL', 'Neo4j'],
  },
  {
    group: 'Frontend',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Angular', 'React', 'Redux', 'HTML5', 'CSS3/Sass'],
  },
  {
    group: 'Architecture & DevOps',
    items: ['Monolith-to-API Migration', 'CI/CD Pipelines', 'Git/GitHub', 'Capistrano', 'Heroku', 'TDD/BDD'],
  },
  {
    group: 'Leadership & Collaboration',
    items: ['Technical Mentorship', 'Code Review Governance', 'Agile/Scrum', 'Stakeholder Alignment'],
  },
  {
    group: 'Languages',
    items: ['English (Professional)', 'French (Professional)', 'Arabic (Native)'],
  },
];

export const BREAK_POINTS = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
};

export const theme = {
  colors: {
    primary: '#F9855B',
    secondary: '#F0F0F0',
    tertiary: '#000',
    fourth: '#423B39',
    hover: '#fff',
  },
  spacing: (val = 1) => `${val * 8}px`,
  buttons: {
    spacings: {
      small: '.5rem',
      medium: '1rem',
      large: '1.5rem',
    },
  },
  typography: {
    fontSizes: {
      xs: '.75em',
      medium: '1.3em',
      large: '1.7em',
      small: '.9em',
    },
    spacings: {
      small: '1rem',
      medium: '1.5rem',
      large: '2rem',
    },
  },
  icons: {
    size: {
      small: 'xs',
      medium: 'sm',
      large: 'lg',
    },
  },
  breakpoints: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920,
  },
};
