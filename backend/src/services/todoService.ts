import { prisma } from '../config/database';
import { CreateTodoInput, UpdateTodoInput } from '../types/todo.types';

export class TodoService {
  /**
   * Get all todos ordered by date
   */
  async getAllTodos() {
    return await prisma.todo.findMany({
      orderBy: { dateTime: 'asc' },
    });
  }

  /**
   * Get single todo by ID
   */
  async getTodoById(id: string) {
    return await prisma.todo.findUnique({
      where: { id },
    });
  }

  /**
   * Create new todo
   */
  async createTodo(data: CreateTodoInput) {
    return await prisma.todo.create({
      data,
    });
  }

  /**
   * Update existing todo
   */
  async updateTodo(id: string, data: UpdateTodoInput) {
    // Check if todo exists
    const existingTodo = await this.getTodoById(id);
    if (!existingTodo) {
      throw new Error('Todo not found');
    }

    return await prisma.todo.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete todo
   */
  async deleteTodo(id: string) {
    // Check if todo exists
    const existingTodo = await this.getTodoById(id);
    if (!existingTodo) {
      throw new Error('Todo not found');
    }

    return await prisma.todo.delete({
      where: { id },
    });
  }

  /**
   * Toggle completion status
   */
  async toggleComplete(id: string) {
    const todo = await this.getTodoById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }

    return await prisma.todo.update({
      where: { id },
      data: { isCompleted: !todo.isCompleted },
    });
  }
}
