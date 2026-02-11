let pendingList = document.getElementById("pendingList");
let completedList = document.getElementById("completedList");
let taskInput = document.getElementById("taskInput");

function getCurrentTime() {
    return new Date().toLocaleString();
}

function addTask() {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <strong>${taskText}</strong>
        <div class="time">Added: ${getCurrentTime()}</div>

        <div class="task-actions">
            <button class="complete" onclick="completeTask(this)">Complete</button>
            <button class="edit" onclick="editTask(this)">Edit</button>
            <button class="delete" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    pendingList.appendChild(li);
    taskInput.value = "";
}

function completeTask(btn) {
    let li = btn.parentElement.parentElement;
    let timeDiv = li.querySelector(".time");

    timeDiv.innerHTML += `<br>Completed: ${getCurrentTime()}`;

    btn.remove(); // remove complete button
    completedList.appendChild(li);
}

function editTask(btn) {
    let li = btn.parentElement.parentElement;
    let taskText = li.querySelector("strong");

    let newTask = prompt("Edit task:", taskText.innerText);
    if (newTask !== null && newTask.trim() !== "") {
        taskText.innerText = newTask;
    }
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}
