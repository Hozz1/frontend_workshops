export const getUIElements = () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  if (!(form instanceof HTMLFormElement)) throw new Error('Todo form not found');
  if (!(input instanceof HTMLInputElement)) throw new Error('Todo input not found');
  if (!(list instanceof HTMLUListElement)) throw new Error('Todo list not found');

  return { form, input, list };
};

export const renderTodos = (list, todos, onToggle, onDelete) => {
  list.innerHTML = '';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = `todo-item ${todo.completed ? 'done' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => onToggle(todo.id));

    const title = document.createElement('span');
    title.textContent = todo.title;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Удалить';
    removeButton.addEventListener('click', () => onDelete(todo.id));

    item.append(checkbox, title, removeButton);
    list.append(item);
  });
};
