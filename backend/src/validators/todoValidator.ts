import { z } from 'zod';

// Validate and transform ISO string to Date
const dateStringSchema = z
  .string()
  .datetime({ message: 'Invalid ISO 8601 date format' })
  .transform((str) => new Date(str));

export const createTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters')
    .trim(),
  description: z
    .string()
    .max(500, 'Description must be less than 500 characters')
    .trim(),
  dateTime: dateStringSchema,
  location: z
    .string()
    .max(200, 'Location must be less than 200 characters')
    .trim(),
  isCompleted: z.boolean().optional().default(false),
});

export const updateTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters')
    .trim()
    .optional(),
  description: z
    .string()
    .max(500, 'Description must be less than 500 characters')
    .trim()
    .optional(),
  dateTime: dateStringSchema.optional(),
  location: z
    .string()
    .max(200, 'Location must be less than 200 characters')
    .trim()
    .optional(),
  isCompleted: z.boolean().optional(),
});

export const todoIdSchema = z.object({
  id: z.string().uuid('Invalid todo ID format'),
});

// Infer types from schemas (these will have Date, not string)
export type CreateTodoSchemaOutput = z.infer<typeof createTodoSchema>;
export type UpdateTodoSchemaOutput = z.infer<typeof updateTodoSchema>;
