'use client';

import { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Todo, CreateTodoDTO, UpdateTodoDTO } from '@/app/lib/types/todo.types';
import { todoService } from '@/app/lib/services/todoService';
import { useTodoStore } from '@/app/lib/stores/todoStore';

interface TodoFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingTodo?: Todo | null;
}

export const TodoForm = ({ isOpen, onClose, editingTodo }: TodoFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dateTime: '',
    location: '',
  });

  const { updateTodo } = useTodoStore();

  // Populate form when editing
  useEffect(() => {
    if (editingTodo) {
      setFormData({
        title: editingTodo.title,
        description: editingTodo.description,
        dateTime: editingTodo.dateTime.slice(0, 16), // Format for datetime-local input
        location: editingTodo.location,
      });
    } else {
      // Set default date to now
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      setFormData({
        title: '',
        description: '',
        dateTime: now.toISOString().slice(0, 16),
        location: '',
      });
    }
    setErrors({});
  }, [editingTodo, isOpen]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.dateTime) {
      newErrors.dateTime = 'Date and time are required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      if (editingTodo) {
        // Update existing todo
        const updateData: UpdateTodoDTO = {
          ...formData,
          dateTime: new Date(formData.dateTime).toISOString(),
        };
        const updated = await todoService.updateTodo(editingTodo.id, updateData);
        updateTodo(updated);
      } else {
        // Create new todo
        const createData: CreateTodoDTO = {
          ...formData,
          dateTime: new Date(formData.dateTime).toISOString(),
          isCompleted: false,
        };
        await todoService.createTodo(createData); //removed adding to store here cuz Socket will handle it
      }

      onClose();
    } catch (error) {
      console.error('Failed to save todo:', error);
      setErrors({ submit: 'Failed to save todo. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTodo ? 'Edit Todo' : 'Create New Todo'}
      footer={
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            className="flex-1"
          >
            {editingTodo ? 'Update' : 'Create'}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title *"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Enter todo title"
          error={errors.title}
          maxLength={100}
        />

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter description (optional)"
            rows={3}
            maxLength={500}
            className="px-4 py-2.5 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-300/20 dark:border-gray-700/20 text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        <Input
          label="Date & Time *"
          type="datetime-local"
          value={formData.dateTime}
          onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
          error={errors.dateTime}
        />

        <Input
          label="Location"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="Enter location (optional)"
          maxLength={200}
        />

        {errors.submit && (
          <div className="p-3 rounded-lg bg-error/10 text-error text-sm">
            {errors.submit}
          </div>
        )}
      </form>
    </Modal>
  );
};
