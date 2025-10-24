function addTask() {
  const taskInput = document.getElementById('task');
  const datetimeInput = document.getElementById('datetime');
  const taskList = document.getElementById('taskList');

  const taskText = taskInput.value.trim();
  const dateTime = datetimeInput.value;

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <div>
      <strong>${taskText}</strong><br>
      <small>${dateTime ? new Date(dateTime).toLocaleString() : ''}</small>
    </div>
    <div class="actions">
      <button onclick="toggleComplete(this)">✅</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">❌</button>
    </div>
  `;
  taskList.appendChild(li);

  taskInput.value = '';
  datetimeInput.value = '';
}

function toggleComplete(btn) {
  const li = btn.parentElement.parentElement;
  li.classList.toggle('completed');
}

function editTask(btn) {
  const li = btn.parentElement.parentElement;
  const text = li.querySelector('strong').innerText;
  const newText = prompt('Edit task:', text);
  if (newText) li.querySelector('strong').innerText = newText;
}

function deleteTask(btn) {
  const li = btn.parentElement.parentElement;
  li.remove();
}
