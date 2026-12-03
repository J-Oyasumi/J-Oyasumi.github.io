/** Shared English interface labels. Editorial content lives in content/*.md. */
export const labels = {
  theme: { light: 'Light', dark: 'Dark', currentTheme: 'Current theme' },
  home: { news: 'News', selectedPublications: 'Selected Publications', viewAll: 'View all publications' },
  publications: {
    searchPlaceholder: 'Search publications...',
    noResults: 'No publications found matching your criteria.',
    abstract: 'Abstract',
    code: 'Code',
    paper: 'Paper',
    website: 'Project Page',
    equalContribution: '* Equal contribution',
    otherResearch: 'Other Research',
  },
} as const;
