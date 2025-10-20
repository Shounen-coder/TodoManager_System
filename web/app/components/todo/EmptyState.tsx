'use client';

import { ListTodo } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

export const EmptyState = ({ message = 'No todos yet' }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center mb-4">
        <ListTodo className="w-10 h-10 text-text-secondary-light dark:text-text-secondary-dark" />
      </div>
      <p className="text-lg font-medium text-text-secondary-light dark:text-text-secondary-dark">
        {message}
      </p>
      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1">
        Create your first todo to get started
      </p>
    </div>
  );
};
