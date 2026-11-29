export const SKILLS = [
  {
    group: 'Back-End',
    items: ['Ruby on Rails (up to v8)', 'Ruby', 'REST APIs', 'MVC architecture', 'Hotwire (Turbo Streams, Stimulus)', 'Sidekiq', 'Redis', 'ActiveAdmin', 'Rack::Attack', 'Noticed'],
  },
  {
    group: 'Integrations',
    items: ['SSO / Active Directory', 'SAP', 'Adyen', 'Xero', 'QuickBooks', 'AWS S3 / SFTP', 'Webhooks'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Neo4j', 'Indexing & Query Optimization'],
  },
  {
    group: 'Front-End',
    items: ['JavaScript (ES6+)', 'Angular / AngularJS', 'React', 'Redux', 'HTML5', 'CSS3 / Sass'],
  },
  {
    group: 'DevOps & Testing',
    items: ['Docker', 'Kamal', 'Capistrano', 'Heroku', 'GitHub Actions', 'CI/CD', 'Git', 'RSpec', 'Minitest', 'TDD / BDD'],
  },
  {
    group: 'Leadership & Languages',
    items: ['Team Management (6 devs)', 'Code Review', 'Mentoring', 'Architecture Design', 'Release Management', 'English (C1)', 'French (B2)', 'Arabic (Native)'],
  },
];

export const theme = {
  colors: {
    primary: '#F9855B',
    secondary: '#F0F0F0',
    tertiary: '#000',
    fourth: '#423B39',
    hover: '#fff',
  },
  spacing: (val = 1) => `${val * 8}px`,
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
