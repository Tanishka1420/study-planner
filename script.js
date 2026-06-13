const taskInput = document.getElementById("taskInput");
const deadlineInput = document.getElementById("deadlineInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* -------------------- THEME -------------------- */

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});

/* -------------------- STORAGE -------------------- */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* -------------------- PROGRESS -------------------- */

function updateProgress() {

    const totalTasks = tasks.length;

    if (totalTasks === 0) {
        progressBar.style.width = "0%";
        progressText.textContent = "0% Completed";
        return;
    }

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const percentage = Math.round(
        (completedTasks / totalTasks) * 100
    );

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        `${completedTasks}/${totalTasks} Tasks Completed (${percentage}%)`;
}

/* -------------------- FILTER -------------------- */

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

window.filterTasks = filterTasks;

/* -------------------- RENDER -------------------- */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(
            task => !task.completed
        );
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach((task) => {

        const originalIndex = tasks.indexOf(task);

        const taskCard = document.createElement("div");
        taskCard.classList.add("task-card");

        const today =
            new Date().toISOString().split("T")[0];

        if (
            task.deadline < today &&
            !task.completed
        ) {
            taskCard.classList.add("overdue");
        }

        taskCard.innerHTML = `
            <div class="task-header">

                <span class="task-title ${task.completed ? "completed" : ""}">
                    ${task.name}
                </span>

                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

            </div>

            <div class="task-info">
                📅 Deadline: ${task.deadline}
            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${originalIndex})"
                >
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${originalIndex})"
                >
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(taskCard);
    });

    updateProgress();
}

/* -------------------- ADD TASK -------------------- */

function addTask() {

    const name = taskInput.value.trim();
    const deadline = deadlineInput.value;
    const priority = priorityInput.value;

    if (!name || !deadline || !priority) {
        alert("Please fill all fields!");
        return;
    }

    const newTask = {
        name,
        deadline,
        priority,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    deadlineInput.value = "";
    priorityInput.value = "";
}

/* -------------------- TOGGLE TASK -------------------- */

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

/* -------------------- DELETE TASK -------------------- */

function deleteTask(index) {

    if (
        confirm(
            "Are you sure you want to delete this task?"
        )
    ) {
        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }
}

window.toggleTask = toggleTask;
window.deleteTask = deleteTask;

/* -------------------- EVENTS -------------------- */

addTaskBtn.addEventListener(
    "click",
    addTask
);

renderTasks();