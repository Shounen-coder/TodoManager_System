'use client';

import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useTodoStore } from '../lib/stores/todoStore';
import { API_URL } from '../lib/utils/constants';
import { Todo } from '../lib/types/todo.types';



export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const { addTodo, updateTodo, removeTodo } = useTodoStore();

  useEffect(() => {
    // Initialize socket connection only once
    if (!socketRef.current) {
      socketRef.current = io(API_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      const socket = socketRef.current;

      socket.on('connect', () => {
        console.log('✅ Socket connected:', socket.id);
      });

      socket.on('disconnect', () => {
        console.log('❌ Socket disconnected');
      });

      socket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
      });

      // Listen for real-time events
      socket.on('todo:created', (todo: Todo) => {
        console.log('📝 Todo created:', todo);
        addTodo(todo);
      });

      socket.on('todo:updated', (todo: Todo) => {
        console.log('✏️ Todo updated:', todo);
        updateTodo(todo);
      });

      socket.on('todo:deleted', ({ id }: { id: string }) => {
        console.log('🗑️ Todo deleted:', id);
        removeTodo(id);
      });

      socket.on('todo:toggled', (todo: Todo) => {
        console.log('✅ Todo toggled:', todo);
        updateTodo(todo);
      });
    }

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [addTodo, updateTodo, removeTodo]);

  return socketRef.current;
};
