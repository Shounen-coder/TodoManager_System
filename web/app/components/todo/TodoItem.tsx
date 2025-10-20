'use client';

import { useState } from 'react';
import { Clock, MapPin, Trash2, Edit, MoreVertical } from 'lucide-react';
import { Todo } from '@/app/lib/types/todo.types';
import { formatDateTime, isOverdue } from '@/app/lib/utils/dateHelpers';
import { todoService } from '@/app/lib/services/todoService';
import { useTodoStore } from '@/app/lib/stores/todoStore';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export const TodoItem = ({ todo, onEdit }: TodoItemProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const removeTodo = useTodoStore((state) => state.removeTodo);

  const handleToggle = async () => {
    try {
      await todoService.toggleComplete(todo.id);
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this todo?')) return;

    setIsDeleting(true);
    try {
      await todoService.deleteTodo(todo.id);
      removeTodo(todo.id);
    } catch (error) {
      console.error('Failed to delete todo:', error);
      setIsDeleting(false);
    }
  };

  const isTaskOverdue = !todo.isCompleted && isOverdue(todo.dateTime);

  return (
    <div
      className={`
        group relative p-4 rounded-lg border transition-all duration-200 animate-slide-up
        ${todo.isCompleted
          ? 'bg-surface-light/50 dark:bg-surface-dark/50 border-secondary/10'
          : 'bg-surface-light dark:bg-surface-dark border-gray-300/20 dark:border-gray-700/20 hover:border-accent'
        }
        ${isDeleting ? 'opacity-50 pointer-events-none' : ''}
      `}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className="mt-1 flex-shrink-0"
        >
          <div
            className={`
              w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
              ${todo.isCompleted
                ? 'bg-accent border-accent'
                : 'border-secondary/40 hover:border-accent'
              }
            `}
          >
            {todo.isCompleted && (
              <svg className="w-3 h-3 text-background-dark dark:text-background-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`
              font-medium text-lg mb-1 transition-all duration-200
              ${todo.isCompleted
                ? 'line-through text-text-secondary-light dark:text-text-secondary-dark'
                : 'text-text-primary-light dark:text-text-primary-dark'
              }
            `}
          >
            {todo.title}
          </h3>

          {todo.description && (
            <p
              className={`
                text-sm mb-3
                ${todo.isCompleted
                  ? 'text-text-secondary-light/70 dark:text-text-secondary-dark/70'
                  : 'text-text-secondary-light dark:text-text-secondary-dark'
                }
              `}
            >
              {todo.description}
            </p>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-3 text-sm">
            <div className={`flex items-center gap-1.5 ${isTaskOverdue ? 'text-error' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
              <Clock className="w-4 h-4" />
              <span>{formatDateTime(todo.dateTime)}</span>
              {isTaskOverdue && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-error/10 text-error font-medium">
                  Overdue
                </span>
              )}
            </div>

            {todo.location && (
              <div className="flex items-center gap-1.5 text-text-secondary-light dark:text-text-secondary-dark">
                <MapPin className="w-4 h-4" />
                <span>{todo.location}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-bg-light dark:hover:bg-bg-dark transition-all"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-12 z-20 w-40 bg-surface-light dark:bg-surface-dark border border-gray-300/20 dark:border-gray-700/20 rounded-lg shadow-lg overflow-hidden animate-fade-in">
                <button
                  onClick={() => {
                    onEdit(todo);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2.5 text-left flex items-center gap-2 hover:bg-bg-light dark:hover:bg-bg-dark transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="w-full px-4 py-2.5 text-left flex items-center gap-2 text-error hover:bg-error/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
