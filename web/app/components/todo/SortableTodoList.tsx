'use client';

import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
    DropAnimation,
    defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableTodoItem } from './SortableTodoItem';
import { TodoItem } from './TodoItem';
import { Todo } from '@/app/lib/types/todo.types';
import { useTodoStore } from '@/app/lib/stores/todoStore';

interface SortableTodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
}

export const SortableTodoList = ({ todos, onEdit }: SortableTodoListProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { reorderTodos, sortBy } = useTodoStore();

  const isDragEnabled = sortBy === 'manual';

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // CUSTOM DROP ANIMATION
  const dropAnimation: DropAnimation = {
    duration: 0,
  easing: 'linear',
    
  };


  const handleDragStart = (event: DragStartEvent) => {
    if (!isDragEnabled) return;
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = todos.findIndex((todo) => todo.id === active.id);
      const newIndex = todos.findIndex((todo) => todo.id === over.id);

      const reorderedTodos = arrayMove(todos, oldIndex, newIndex);
      reorderTodos(reorderedTodos);
    }

    setActiveId(null);
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  const activeTodo = todos.find((todo) => todo.id === activeId);

  // If drag is disabled, render simple list
  if (!isDragEnabled) {
    return (
      <div className="space-y-3">
        {todos.map((todo) => (
          <div key={todo.id}>
            <TodoItem todo={todo} onEdit={onEdit} />
          </div>
        ))}
      </div>
    );
  }

  // Drag-enabled list
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext items={todos.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {todos.map((todo) => (
            <SortableTodoItem 
              key={todo.id} 
              todo={todo} 
              onEdit={onEdit}
              isDragEnabled={isDragEnabled}
            />
          ))}
        </div>
      </SortableContext>

      {/* Drag Overlay - No rotation, just elevation */}
      <DragOverlay dropAnimation={dropAnimation}>
        {activeTodo ? (
          <div className="opacity-90 shadow-2xl scale-105">
            <TodoItem todo={activeTodo} onEdit={onEdit} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
