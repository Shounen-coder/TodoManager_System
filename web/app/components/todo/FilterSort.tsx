'use client';

import { ArrowUpDown, Filter } from 'lucide-react';
import { useTodoStore } from '@/app/lib/stores/todoStore';
import { SortOption, FilterOption } from '@/app/lib/types/todo.types';
import { FILTER_OPTIONS } from '@/app/lib/utils/constants';

const SORT_OPTIONS = {
  manual: 'My Order',
  name: 'Name',
  date: 'Date',
  status: 'Status',
} as const;

export const FilterSort = () => {
  const { sortBy, filterBy, setSortBy, setFilterBy } = useTodoStore();

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark" />
        <div className="flex gap-1 bg-surface-light dark:bg-surface-dark rounded-lg p-1 border border-gray-300/20 dark:border-gray-700/20">
          {Object.entries(FILTER_OPTIONS).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilterBy(key as FilterOption)}
              className={`
                px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200
                ${filterBy === key
                  ? 'bg-accent text-bg-dark shadow-sm'
                  : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark'
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <ArrowUpDown className="w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark" />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="px-3 py-1.5 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-300/20 dark:border-gray-700/20 text-text-primary-light dark:text-text-primary-dark text-sm font-medium focus:outline-none focus:border-accent transition-colors cursor-pointer"
        >
          {Object.entries(SORT_OPTIONS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Drag indicator when manual mode - No grip icon */}
      {sortBy === 'manual' && (
        <div className="flex items-center gap-2 text-xs text-accent bg-accent/10 px-3 py-1.5 rounded-lg border border-accent/20">
          <span className="font-medium">Drag items to reorder</span>
        </div>
      )}
    </div>
  );
};
