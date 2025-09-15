function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const taskList = document.getElementById("taskList");

    const li = document.createElement("li");
    li.innerHTML = `
        ${taskText}
        <span>
            <button onclick="toggleComplete(this)">✔</button>
            <button onclick="deleteTask(this)">✖</button>
        </span>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(button) {
    const li = button.parentElement.parentElement;
    li.remove();
}

function toggleComplete(button) {
    const li = button.parentElement.parentElement;
    li.classList.toggle("completed");
}
