'use client';

import { create } from 'zustand';
import { Todo, SortOption, FilterOption } from '../types/todo.types';
import { todoService } from '../services/todoService';

interface TodoState {
  todos: Todo[];
  searchQuery: string;
  sortBy: SortOption;
  filterBy: FilterOption;
  isLoading: boolean;
  error: string | null;

  fetchTodos: () => Promise<void>;
  addTodo: (todo: Todo) => void;
  updateTodo: (todo: Todo) => void;
  removeTodo: (id: string) => void;
  reorderTodos: (todos: Todo[]) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sortBy: SortOption) => void;
  setFilterBy: (filterBy: FilterOption) => void;
  clearCompleted: () => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  searchQuery: '',
  sortBy: 'manual', // Default to manual order for drag-drop
  filterBy: 'all',
  isLoading: false,
  error: null,

  fetchTodos: async () => {
    set({ isLoading: true, error: null });
    try {
      const todos = await todoService.getAllTodos();
      set({ todos, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  addTodo: (todo) =>
    set((state) => ({
      todos: [...state.todos, todo],
    })),

  updateTodo: (updatedTodo) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === updatedTodo.id ? updatedTodo : todo
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),

  reorderTodos: (todos) => {
    set({ todos });
    // Automatically switch to manual sort when user drags
    if (get().sortBy !== 'manual') {
      set({ sortBy: 'manual' });
    }
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setSortBy: (sortBy) => set({ sortBy }),

  setFilterBy: (filterBy) => set({ filterBy }),

  clearCompleted: async () => {
    const completedTodos = get().todos.filter((todo) => todo.isCompleted);
    try {
      await Promise.all(
        completedTodos.map((todo) => todoService.deleteTodo(todo.id))
      );
      set((state) => ({
        todos: state.todos.filter((todo) => !todo.isCompleted),
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },
}));

// Selector hooks
export const useFilteredTodos = () => {
  const todos = useTodoStore((state) => state.todos);
  const searchQuery = useTodoStore((state) => state.searchQuery);
  const sortBy = useTodoStore((state) => state.sortBy);
  const filterBy = useTodoStore((state) => state.filterBy);

  // Filter by status
  let filtered = todos.filter((todo) => {
    if (filterBy === 'active') return !todo.isCompleted;
    if (filterBy === 'completed') return todo.isCompleted;
    return true;
  });

  // Filter by search query
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (todo) =>
        todo.title.toLowerCase().includes(query) ||
        todo.description.toLowerCase().includes(query) ||
        todo.location.toLowerCase().includes(query)
    );
  }

  // Sort (only when not manual)
  if (sortBy !== 'manual') {
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'date':
          return new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime();
        case 'status':
          return Number(a.isCompleted) - Number(b.isCompleted);
        default:
          return 0;
      }
    });
  }

  // Manual order: return as-is (user's drag order)
  return filtered;
};

export const useTodoStats = () => {
  const todos = useTodoStore((state) => state.todos);
  
  return {
    total: todos.length,
    active: todos.filter((todo) => !todo.isCompleted).length,
    completed: todos.filter((todo) => todo.isCompleted).length,
  };
};
