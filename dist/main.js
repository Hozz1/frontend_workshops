import { deleteTodo, toggleTodo, createTodo } from './todoService.js';
import { loadTodos, saveTodos } from './storage.js';
import { getUIElements, renderTodos } from './ui.js';

const { form, input, list } = getUIElements();
let todos = loadTodos();

const updateState = (nextTodos) => {
  todos = nextTodos;
  saveTodos(todos);
  render();
};

const handleToggle = (id) => updateState(toggleTodo(todos, id));
const handleDelete = (id) => updateState(deleteTodo(todos, id));
const render = () => renderTodos(list, todos, handleToggle, handleDelete);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  updateState([...todos, createTodo(title)]);
  input.value = '';
});

render();
