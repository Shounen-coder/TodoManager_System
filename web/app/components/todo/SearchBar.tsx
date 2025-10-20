'use client';

import { Search, X } from 'lucide-react';
import { useTodoStore } from '@/app/lib/stores/todoStore';

export const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useTodoStore();

  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary-light dark:text-text-secondary-dark" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search todos..."
        className="w-full pl-12 pr-12 py-3 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-300/20 dark:border-gray-700/20 text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:outline-none focus:border-accent transition-colors"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-bg-light dark:hover:bg-bg-dark transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
