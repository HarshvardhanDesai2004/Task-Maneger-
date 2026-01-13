const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Enable Add Task button only when input is not empty
taskInput.addEventListener("input", function () {
    addTaskBtn.disabled = taskInput.value.trim() === "";
});

// Add task
addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.addEventListener("click", function () {
        span.classList.toggle("completed");
        updateCounts();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounts();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    addTaskBtn.disabled = true;
    updateCounts();
});

// Update task counts
function updateCounts() {
    totalTasks.textContent = taskList.children.length;
    completedTasks.textContent = document.querySelectorAll(".completed").length;
}
