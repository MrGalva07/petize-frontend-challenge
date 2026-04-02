export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.github.com';

export const GITHUB_CONFIG = {
  PER_PAGE: 10,
  DEFAULT_SORT: 'created',
  SORT_OPTIONS: ['created', 'updated', 'pushed', 'full_name'] as const,
} as const;

export const ROUTES = {
  HOME: '/',
  PROFILE: '/profile/:username',
} as const;