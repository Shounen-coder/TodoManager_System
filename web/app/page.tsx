'use client';

import { useEffect, useState } from 'react';
import { Header } from './components/common/Header';
import { SearchBar } from './components/todo/SearchBar';
import { FilterSort } from './components/todo/FilterSort';
import { ActionBar } from './components/todo/ActionBar';
import { SortableTodoList } from './components/todo/SortableTodoList'; // NEW
import { TodoForm } from './components/todo/TodoForm';
import { EmptyState } from './components/todo/EmptyState';
import { useTodoStore, useFilteredTodos } from './lib/stores/todoStore';
import { useSocket } from './hooks/useSocket';
import { Todo } from './lib/types/todo.types';
import { Loader2 } from 'lucide-react';
import { useHydration } from './hooks/useHydration';

export default function HomePage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const {
    fetchTodos,
    searchQuery,
    filterBy,
    isLoading,
    error,
  } = useTodoStore();

  const filteredTodos = useFilteredTodos();
  const isHydrated = useHydration();

  useSocket();

  useEffect(() => {
    if (isHydrated) {
      fetchTodos();
    }
  }, [fetchTodos, isHydrated]);

  const handleCreateTodo = () => {
    setEditingTodo(null);
    setIsFormOpen(true);
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTodo(null);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-200">
        <Header onCreateTodo={handleCreateTodo} />
        <main className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-200">
      <Header onCreateTodo={handleCreateTodo} />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <SearchBar />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <FilterSort />
          <ActionBar />
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-error/10 border border-error/20 text-error animate-fade-in">
            <p className="font-medium">Error: {error}</p>
          </div>
        )}

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        )}

        {!isLoading && (
          <>
            {filteredTodos.length === 0 ? (
              <EmptyState
                message={
                  searchQuery
                    ? 'No todos match your search'
                    : filterBy === 'active'
                    ? 'No active todos'
                    : filterBy === 'completed'
                    ? 'No completed todos'
                    : 'No todos yet'
                }
              />
            ) : (
              /* Replace TodoItem map with SortableTodoList */
              <SortableTodoList todos={filteredTodos} onEdit={handleEditTodo} />
            )}
          </>
        )}

        {!isLoading && filteredTodos.length > 0 && (
          <div className="text-center py-6 text-sm text-text-secondary-light dark:text-text-secondary-dark">
            Showing {filteredTodos.length} {filteredTodos.length === 1 ? 'todo' : 'todos'}
          </div>
        )}
      </main>

      <TodoForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        editingTodo={editingTodo}
      />
    </div>
  );
}
