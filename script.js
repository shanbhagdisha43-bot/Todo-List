let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// CREATE
function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    input.value = "";

    displayTasks();
}


// SAVE DATA
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// READ / DISPLAY
function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }


    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        li.innerHTML = `

            <input 
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${task.id})"
            >

            <span 
                class="task-text ${task.completed ? "completed" : ""}"
            >
                ${task.text}
            </span>

            <div class="task-buttons">

                <button 
                    class="edit-btn"
                    onclick="editTask(${task.id})"
                >
                    Edit
                </button>

                <button 
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}


// UPDATE / COMPLETE TASK
function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (task) {

        task.completed = !task.completed;

    }

    saveTasks();

    displayTasks();

}


// UPDATE / EDIT
function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    const newText = prompt("Edit your task:", task.text);

    if (newText !== null && newText.trim() !== "") {

        task.text = newText.trim();

        saveTasks();

        displayTasks();

    }

}


// DELETE
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();

}


// FILTER
function showTasks(filter) {

    currentFilter = filter;

    displayTasks();

}


// DISPLAY TASKS WHEN PAGE LOADS
displayTasks();