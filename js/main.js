let form = document.querySelector("form");
let inputText = document.querySelector(".input-text");
let taskList = document.querySelector(".task-list");
let totalTasksP = document.querySelector("#all-tasks-p");
let completedTasksP = document.querySelector("#completed-tasks-p");
let tasks = (JSON.parse(localStorage.getItem("tasks")) || []).map((task, index) => ({
    ...task,
    id: task.id || `${Date.now()}-${index}-${Math.random().toString(16).slice(2)}`
}));
function updateCounters(){
    let allTasks = taskList.querySelectorAll(".task-item");
    let completedTasks = taskList.querySelectorAll(".task-item.hover");
    totalTasksP.textContent = allTasks.length;
    completedTasksP.textContent = completedTasks.length;
}
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function createTask(task) {
    const liItem = document.createElement("li");
    liItem.classList.add("task-item");
    const taskText = document.createElement("span");
    taskText.classList.add("span-item");
    taskText.textContent = task.text;
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    liItem.appendChild(taskText);
    liItem.appendChild(deleteBtn);
    taskList.appendChild(liItem);
    if (task.completed) {
        liItem.classList.add("hover");
    }
    liItem.addEventListener("click", () => {
        liItem.classList.toggle("hover");
        const currentTask = tasks.find(
            item => item.id === task.id
        );
        if (currentTask) {
            currentTask.completed = liItem.classList.contains("hover");
        }
        updateCounters();
        saveTasks();
    });
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        tasks = tasks.filter(
            item => item.id !== task.id
        );
        liItem.remove();
        updateCounters();
        saveTasks();
    });
    updateCounters();
}
function funall(e){
    e.preventDefault();
    if (inputText.value.trim() === "") {
        return;
    }
    let newTask = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        text: inputText.value.trim(),
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    createTask(newTask);
    inputText.value = "";
}
form.addEventListener("submit",funall);
tasks.forEach((task)=>{
    createTask(task);
});
function updateClock() {
    const now = new Date();
    const dateEl = document.querySelector('.date-display');
    if (dateEl) {
        dateEl.textContent = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
}
updateClock();
setInterval(updateClock, 1000);
