export const createTodo = (title) => ({
  id: crypto.randomUUID(),
  title,
  completed: false,
});

export const toggleTodo = (todos, id) =>
  todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );

export const deleteTodo = (todos, id) => todos.filter((todo) => todo.id !== id);
