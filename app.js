let taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task.text, task.completed));
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

    createTask(task, false);
    saveTasks();

    input.value = "";
}

function createTask(taskText, isCompleted) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;

    if (isCompleted) {
        span.classList.add("completed");
    }

    // Toggle complete
    span.onclick = function () {
        span.classList.toggle("completed");
        saveTasks();
    };

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function (e) {
        e.stopPropagation();
        let newTask = prompt("Edit task:", span.innerText);
        if (newTask !== null && newTask !== "") {
            span.innerText = newTask;
            saveTasks();
        }
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";

    deleteBtn.onclick = function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}
// Save tasks to local storage
function saveTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});


function clearAll() {
    document.getElementById("taskList").innerHTML = "";
    localStorage.removeItem("tasks");
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    let btn = document.querySelector(".dark-btn");

    if (document.body.classList.contains("dark")) {
        btn.innerText = "☀️";
    } else {
        btn.innerText = "🌙";
    }
}