import { deleteTodo, toggleTodo, createTodo } from './todoService.js';
import { loadTodos, saveTodos } from './storage.js';
import type { Todo } from './types.js';
import { getUIElements, renderTodos } from './ui.js';

const { form, input, list } = getUIElements();

let todos: Todo[] = loadTodos();

const updateState = (nextTodos: Todo[]): void => {
  todos = nextTodos;
  saveTodos(todos);
  render();
};

const handleToggle = (id: string): void => {
  updateState(toggleTodo(todos, id));
};

const handleDelete = (id: string): void => {
  updateState(deleteTodo(todos, id));
};

const render = (): void => {
  renderTodos(list, todos, handleToggle, handleDelete);
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (!title) {
    return;
  }

  updateState([...todos, createTodo(title)]);
  input.value = '';
});

render();
