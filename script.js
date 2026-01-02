const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const priorityInput = document.getElementById("priority");

const totalTasksEl = document.getElementById("totalTasks");
const completedTasksEl = document.getElementById("completedTasks");
const progressEl = document.getElementById("progress");
const progressText = document.getElementById("progressText");

const themeToggle = document.getElementById("themeToggle");

document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    loadTheme();
    updateTracker();
});

/* Add Task */
function addTask() {
    if (!taskInput.value.trim()) return;

    const task = {
        text: taskInput.value,
        date: dueDateInput.value,
        priority: priorityInput.value,
        completed: false
    };

    createTask(task);
    saveTask(task);

    taskInput.value = "";
    dueDateInput.value = "";
    priorityInput.value = "low";
}

/* Create Task */
function createTask(task) {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
        <div class="task-top">
            <span onclick="toggleComplete(this)">${task.text}</span>
            <span class="priority ${task.priority}">
                ${task.priority.toUpperCase()}
            </span>
        </div>
        <small>📅 ${task.date || "No due date"}</small>
        <div class="actions">
            <button onclick="markDone(this)">✔️</button>
            <button onclick="editTask(this)">✏️</button>
            <button onclick="deleteTask(this)">❌</button>
        </div>
    `;

    taskList.appendChild(li);
    updateTracker();
}

/* Toggle Complete */
function toggleComplete(el) {
    el.closest("li").classList.toggle("completed");
    updateStorage();
}

/* Done Button */
function markDone(btn) {
    btn.closest("li").classList.add("completed");
    updateStorage();
}

/* Edit Task */
function editTask(btn) {
    const li = btn.closest("li");
    const span = li.querySelector(".task-top span");
    const newText = prompt("Edit task:", span.textContent);
    if (newText && newText.trim()) {
        span.textContent = newText.trim();
        updateStorage();
    }
}

/* Delete */
function deleteTask(btn) {
    btn.closest("li").remove();
    updateStorage();
}

/* Tracker + Progress */
function updateTracker() {
    const tasks = document.querySelectorAll("li");
    const completed = document.querySelectorAll("li.completed");

    const total = tasks.length;
    const done = completed.length;

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = done;

    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    progressEl.style.width = percent + "%";
    progressText.textContent = `${percent}% Completed`;
}

/* Storage */
function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    updateTracker();
}

function updateStorage() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.querySelector(".task-top span").textContent,
            date: li.querySelector("small").textContent.replace("📅 ", ""),
            priority: li.querySelector(".priority").textContent.toLowerCase(),
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    updateTracker();
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task));
}

/* Dark Mode */
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark"));
};

function loadTheme() {
    if (localStorage.getItem("theme") === "true") {
        document.body.classList.add("dark");
    }
}
