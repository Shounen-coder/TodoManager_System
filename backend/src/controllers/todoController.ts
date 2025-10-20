import { Request, Response } from 'express';
import { TodoService } from '../services/todoService';
import {
  createTodoSchema,
  updateTodoSchema,
  todoIdSchema,
  CreateTodoSchemaOutput,
  UpdateTodoSchemaOutput,
} from '../validators/todoValidator';
import { ZodError } from 'zod';

const todoService = new TodoService();

export class TodoController {
  /**
   * Get all todos
   */
  async getAllTodos(req: Request, res: Response): Promise<void> {
    try {
      const todos = await todoService.getAllTodos();
      res.json(todos);
    } catch (error) {
      console.error('Error fetching todos:', error);
      res.status(500).json({ 
        error: 'Failed to fetch todos',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  /**
   * Get single todo by ID
   */
  async getTodoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = todoIdSchema.parse(req.params);
      const todo = await todoService.getTodoById(id);

      if (!todo) {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }

      res.json(todo);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          error: 'Validation failed', 
          details: error.issues 
        });
        return;
      }
      
      console.error('Error fetching todo:', error);
      res.status(500).json({ error: 'Failed to fetch todo' });
    }
  }

  /**
   * Create new todo
   */
  async createTodo(req: Request, res: Response): Promise<void> {
    try {
      // Zod automatically transforms dateTime string to Date
      const validatedData: CreateTodoSchemaOutput = createTodoSchema.parse(req.body);
      
      const todo = await todoService.createTodo(validatedData);

      // Emit socket event to all connected clients
      const io = req.app.get('io');
      if (io) {
        io.emit('todo:created', todo);
      }

      res.status(201).json(todo);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          error: 'Validation failed', 
          details: error.issues 
        });
        return;
      }
      
      console.error('Error creating todo:', error);
      res.status(500).json({ 
        error: 'Failed to create todo',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  /**
   * Update existing todo
   */
  async updateTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = todoIdSchema.parse(req.params);
      
      // Zod automatically transforms dateTime string to Date (if provided)
      const validatedData: UpdateTodoSchemaOutput = updateTodoSchema.parse(req.body);
      
      const todo = await todoService.updateTodo(id, validatedData);

      // Emit socket event
      const io = req.app.get('io');
      if (io) {
        io.emit('todo:updated', todo);
      }

      res.json(todo);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          error: 'Validation failed', 
          details: error.issues 
        });
        return;
      }

      if (error instanceof Error && error.message === 'Todo not found') {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }
      
      console.error('Error updating todo:', error);
      res.status(500).json({ error: 'Failed to update todo' });
    }
  }

  /**
   * Delete todo
   */
  async deleteTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = todoIdSchema.parse(req.params);
      await todoService.deleteTodo(id);

      // Emit socket event
      const io = req.app.get('io');
      if (io) {
        io.emit('todo:deleted', { id });
      }

      res.status(204).send();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          error: 'Validation failed', 
          details: error.issues 
        });
        return;
      }

      if (error instanceof Error && error.message === 'Todo not found') {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }
      
      console.error('Error deleting todo:', error);
      res.status(500).json({ error: 'Failed to delete todo' });
    }
  }

  /**
   * Toggle todo completion status
   */
  async toggleComplete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = todoIdSchema.parse(req.params);
      const todo = await todoService.toggleComplete(id);

      // Emit socket event
      const io = req.app.get('io');
      if (io) {
        io.emit('todo:toggled', todo);
      }

      res.json(todo);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          error: 'Validation failed', 
          details: error.issues 
        });
        return;
      }

      if (error instanceof Error && error.message === 'Todo not found') {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }
      
      console.error('Error toggling todo:', error);
      res.status(500).json({ error: 'Failed to toggle todo' });
    }
  }
}
