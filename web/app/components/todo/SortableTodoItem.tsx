'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TodoItem } from './TodoItem';
import { Todo } from '@/app/lib/types/todo.types';

interface SortableTodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  isDragEnabled: boolean;
}

export const SortableTodoItem = ({ todo, onEdit, isDragEnabled }: SortableTodoItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: todo.id,
    disabled: !isDragEnabled,

    //custom transition
    transition: {
  duration: 200,
  easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
}
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragEnabled ? 'grab' : 'default',
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`
        ${isDragging ? 'shadow-2xl scale-105 z-50' : ''} 
        ${isDragEnabled ? 'active:cursor-grabbing' : ''}
        transition-all
      `}
      {...(isDragEnabled ? { ...attributes, ...listeners } : {})}
    >
      <TodoItem todo={todo} onEdit={onEdit} />
    </div>
  );
};
