'use client';

import { Moon, Sun, Plus } from 'lucide-react';
import { useTheme } from '@/app/hooks/useTheme';
import { Button } from './Button';
import { useTodoStats } from '@/app/lib/stores/todoStore';
import { useHydration } from '@/app/hooks/useHydration';

interface HeaderProps {
  onCreateTodo: () => void;
}

export const Header = ({ onCreateTodo }: HeaderProps) => {
  const { isDark, toggleTheme } = useTheme();
  const stats = useTodoStats();
  const isHydrated = useHydration();

  // Prevent hydration mismatch by showing static content during SSR
  if (!isHydrated) {
    return (
      <header className="sticky top-0 z-40 bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur-lg border-b border-gray-300/20 dark:border-gray-700/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
                  Todo Manager
                </h1>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Stay organized, stay productive
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="md"
                onClick={toggleTheme}
                className="p-2"
                aria-label="Toggle theme"
              >
                <Moon className="w-5 h-5" />
              </Button>

              <Button
                variant="primary"
                size="md"
                onClick={onCreateTodo}
                className="gap-2"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">New Todo</span>
              </Button>
            </div>
          </div>

          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-text-secondary-light dark:text-text-secondary-dark">Total:</span>
              <span className="font-semibold text-text-primary-light dark:text-text-primary-dark">0</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-text-secondary-light dark:text-text-secondary-dark">Active:</span>
              <span className="font-semibold text-accent">0</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-text-secondary-light dark:text-text-secondary-dark">Completed:</span>
              <span className="font-semibold text-success">0</span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur-lg border-b border-gray-300/20 dark:border-gray-700/20">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
                Todo Manager
              </h1>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Stay organized, stay productive
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="md"
              onClick={toggleTheme}
              className="p-2"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={onCreateTodo}
              className="gap-2"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">New Todo</span>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-text-secondary-light dark:text-text-secondary-dark">Total:</span>
            <span className="font-semibold text-text-primary-light dark:text-text-primary-dark">
              {stats.total}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-text-secondary-light dark:text-text-secondary-dark">Active:</span>
            <span className="font-semibold text-accent">
              {stats.active}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-text-secondary-light dark:text-text-secondary-dark">Completed:</span>
            <span className="font-semibold text-success">
              {stats.completed}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
