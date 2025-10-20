// Domain types (what Prisma returns)
export interface Todo {
  id: string;
  title: string;
  description: string;
  dateTime: Date;
  location: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// DTO types (what API receives/sends)
export interface CreateTodoDTO {
  title: string;
  description: string;
  dateTime: string; // ISO 8601 string from client
  location: string;
  isCompleted?: boolean;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  dateTime?: string; // ISO 8601 string from client
  location?: string;
  isCompleted?: boolean;
}

// Service layer input types (converted from DTOs)
export type CreateTodoInput = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateTodoInput = Partial<CreateTodoInput>;
