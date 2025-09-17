document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";

    const span = document.createElement("span");
    span.textContent = taskText;
    li.appendChild(span);

    const btnGroup = document.createElement("div");

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn btn-success btn-sm me-2";
    toggleBtn.textContent = "✔";
    toggleBtn.addEventListener("click", () => {
      span.classList.toggle("completed");
    });
    btnGroup.appendChild(toggleBtn);

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-warning btn-sm me-2";
    editBtn.textContent = "✏";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit your task:", span.textContent);
      if (newText !== null && newText.trim() !== "") {
        span.textContent = newText;
      }
    });
    btnGroup.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-sm";
    deleteBtn.textContent = "🗑";
    deleteBtn.addEventListener("click", () => {
      taskList.removeChild(li);
    });
    btnGroup.appendChild(deleteBtn);

    li.appendChild(btnGroup);
    taskList.appendChild(li);

    taskInput.value = "";
  });
});
