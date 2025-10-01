// Task Manager App

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('task-form');
  const input = document.getElementById('task-input');
  const list = document.getElementById('task-list');

  // Load tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function renderTasks() {
    list.innerHTML = '';
    if (tasks.length === 0) {
      const li = document.createElement('li');
      li.textContent = 'No tasks yet.';
      li.style.color = '#888';
      li.style.textAlign = 'center';
      list.appendChild(li);
      return;
    }
    tasks.forEach((task, idx) => {
      const li = document.createElement('li');
      li.className = 'task-item' + (task.completed ? ' completed' : '');
      li.setAttribute('role', 'listitem');

      const label = document.createElement('label');
      label.textContent = task.text;
      label.setAttribute('for', `task-checkbox-${idx}`);

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `task-checkbox-${idx}`;
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', task.completed ? `Mark '${task.text}' as not completed` : `Mark '${task.text}' as completed`);
      checkbox.addEventListener('change', () => {
        tasks[idx].completed = !tasks[idx].completed;
        saveTasks();
        renderTasks();
      });

      const actions = document.createElement('div');
      actions.className = 'task-actions';

      const deleteBtn = document.createElement('button');
      deleteBtn.setAttribute('aria-label', `Delete task '${task.text}'`);
      deleteBtn.innerHTML = '🗑️';
      deleteBtn.addEventListener('click', () => {
        tasks.splice(idx, 1);
        saveTasks();
        renderTasks();
      });

      actions.appendChild(deleteBtn);

      li.appendChild(checkbox);
      li.appendChild(label);
      li.appendChild(actions);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    tasks.unshift({ text, completed: false });
    saveTasks();
    renderTasks();
    input.value = '';
    input.focus();
  });

  renderTasks();
});
