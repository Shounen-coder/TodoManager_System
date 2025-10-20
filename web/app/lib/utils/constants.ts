export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const SORT_OPTIONS = {
  name: 'Name',
  date: 'Date',
  status: 'Status',
} as const;

export const FILTER_OPTIONS = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
} as const;
