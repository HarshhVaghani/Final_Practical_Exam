let tasks = [];

//  LOAD TASKS 
window.onload = function () {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
        displayTasks();
    }
};

//  SAVE TASKS 
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//  ADD / EDIT TASK 
document.getElementById("taskForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("taskId").value;
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;

    if (!title || !dueDate) {
        alert("Title and Due Date are required!");
        return;
    }

    if (id) {
        // Edit task
        const index = tasks.findIndex(t => t.id === id);
        tasks[index] = { id, title, description, dueDate, priority };
        alert("Task updated successfully!");
    } else {
        // Create task
        const task = {
            id: Date.now().toString(),
            title,
            description,
            dueDate,
            priority
        };
        tasks.push(task);
        alert("Task added successfully!");
    }

    saveTasks();
    displayTasks();
    clearForm();
});

//  DISPLAY TASKS 
function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const filter = document.getElementById("filterPriority").value;
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filteredTasks = tasks.filter(task =>
        (filter === "all" || task.priority === filter) &&
        task.title.toLowerCase().includes(search)
    );

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "bg-white p-4 rounded-xl shadow border-l-4 " +
            (task.priority === "high"
                ? "border-red-500"
                : task.priority === "medium"
                    ? "border-yellow-500"
                    : "border-green-500"
            );

        div.innerHTML = `
            <div class="flex justify-between items-start">

                <div>
                    <h3 class="text-xl font-semibold text-gray-800">${task.title}</h3>
                    <p class="text-gray-600 mt-1">${task.description || "No description provided."}</p>

                    <div class="mt-3 flex items-center gap-3 text-sm">
                        <span class="px-2 py-1 bg-gray-100 rounded-md">
                            <b>Due:</b> ${task.dueDate}
                        </span>

                        <span class="px-2 py-1 rounded-md text-white
                            ${task.priority === "high" ? "bg-red-500" : ""}
                            ${task.priority === "medium" ? "bg-yellow-500 text-black" : ""}
                            ${task.priority === "low" ? "bg-green-500" : ""}">
                            ${task.priority.toUpperCase()}
                        </span>
                    </div>
                </div>

                <div class="flex gap-2">
                    <button onclick="editTask('${task.id}')"
                        class="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mt-6">
                        Edit
                    </button>

                    <button onclick="deleteTask('${task.id}')"
                        class="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition mt-6">
                        Delete
                    </button>
                </div>

            </div>
        `;

        list.appendChild(div);
    });
}

//  EDIT TASK 
function editTask(id) {
    const task = tasks.find(t => t.id === id);

    document.getElementById("taskId").value = task.id;
    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;
}

//  DELETE TASK 
function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        displayTasks();
        alert("Task deleted successfully!");
    }
}

//  CLEAR FORM 
function clearForm() {
    document.getElementById("taskId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priority").value = "low";
}

document.getElementById("filterPriority").addEventListener("change", displayTasks);
document.getElementById("searchInput").addEventListener("keyup", displayTasks);
