function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const taskText = taskInput.value.trim();
  const dateTime = taskDate.value;
  
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }
  
  const li = document.createElement("li");
  li.innerHTML = `
    <span>
      <strong>${taskText}</strong> 
      <small>${dateTime ? ` [${dateTime}]` : ""}</small>
    </span>
    <div>
      <button onclick="markCompleted(this)">✔️</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>`;
  document.getElementById("taskList").appendChild(li);
  
  taskInput.value = "";
  taskDate.value = "";
}

function markCompleted(button) {
  const li = button.parentElement.parentElement;
  li.classList.toggle("completed");
}

function editTask(button) {
  const li = button.parentElement.parentElement;
  const span = li.querySelector("span strong");
  const newTask = prompt("Edit task:", span.textContent);
  if (newTask !== null && newTask.trim() !== "") {
    span.textContent = newTask.trim();
  }
}

function deleteTask(button) {
  const li = button.parentElement.parentElement;
  li.remove();
}
