import type { Todo } from './types.js';

export const createTodo = (title: string): Todo => ({
  id: crypto.randomUUID(),
  title,
  completed: false,
});

export const toggleTodo = (todos: Todo[], id: string): Todo[] =>
  todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );

export const deleteTodo = (todos: Todo[], id: string): Todo[] =>
  todos.filter((todo) => todo.id !== id);
