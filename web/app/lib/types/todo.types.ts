export interface Todo {
  id: string;
  title: string;
  description: string;
  dateTime: string; // ISO 8601 string
  location: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDTO {
  title: string;
  description: string;
  dateTime: string;
  location: string;
  isCompleted?: boolean;
}

export interface UpdateTodoDTO extends Partial<CreateTodoDTO> {}

export type SortOption = 'manual'|'name' | 'date' | 'status';
export type FilterOption = 'all' | 'active' | 'completed';
