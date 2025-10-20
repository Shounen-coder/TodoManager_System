'use client';

import { Trash2, RefreshCw } from 'lucide-react';
import { Button } from '../common/Button';
import { useTodoStore, useTodoStats } from '@/app/lib/stores/todoStore';

export const ActionBar = () => {
  const { clearCompleted, fetchTodos } = useTodoStore();
  const stats = useTodoStats();

  const handleClearCompleted = async () => {
    if (!confirm(`Delete ${stats.completed} completed todos?`)) return;
    await clearCompleted();
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={fetchTodos}
        className="gap-2"
      >
        <RefreshCw className="w-4 h-4" />
        <span>Refresh</span>
      </Button>

      {stats.completed > 0 && (
        <Button
          variant="danger"
          size="sm"
          onClick={handleClearCompleted}
          className="gap-2"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Completed ({stats.completed})</span>
        </Button>
      )}
    </div>
  );
};
