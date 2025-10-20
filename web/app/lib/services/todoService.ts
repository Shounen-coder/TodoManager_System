import { Todo, CreateTodoDTO, UpdateTodoDTO } from '../types/todo.types';
import { API_URL } from '../utils/constants';

class TodoService {
  private baseUrl = `${API_URL}/api/todos`;

  async getAllTodos(): Promise<Todo[]> {
    const response = await fetch(this.baseUrl, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch todos');
    }

    return response.json();
  }

  async getTodoById(id: string): Promise<Todo> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch todo');
    }

    return response.json();
  }

  async createTodo(data: CreateTodoDTO): Promise<Todo> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create todo');
    }

    return response.json();
  }

  async updateTodo(id: string, data: UpdateTodoDTO): Promise<Todo> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update todo');
    }

    return response.json();
  }

  async deleteTodo(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }
  }

  async toggleComplete(id: string): Promise<Todo> {
    const response = await fetch(`${this.baseUrl}/${id}/toggle`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to toggle todo');
    }

    return response.json();
  }
}

export const todoService = new TodoService();
