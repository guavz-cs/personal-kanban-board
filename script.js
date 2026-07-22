const tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        status: "to-do"
    }, 
    {
        id: 2,
        title: "Build Portfolio",
        status: "in-progress"
    },
    {
        id: 3,
        title: "Learn Git",
        status: "done"
    }
];

const todoDiv = document.getElementById("todo-list");
const progressDiv = document.getElementById("progress-list");
const doneDiv = document.getElementById("done-list");
const input = document.getElementById("task");
const addBtn = document.getElementById("add");

function validInput(title) {
    if(title === ""){
        alert("Task title cannot be empty, please enter a title.");
        return false;
    }
    return true;
}

function handleAdd() {
    const title = input.value.trim();
    const task = validInput(title);
    const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
    if(task){
        tasks.push({
            id: maxId + 1,
            title: title,
            status: "to-do"
        });
        input.value = "";
    }
    renderBoard();
}

addBtn.addEventListener("click", handleAdd);

function clearBoard() {
    todoDiv.innerHTML = "";
    progressDiv.innerHTML = "";
    doneDiv.innerHTML = "";
}

function renderTask(title, div) {
    const p = document.createElement("p");
    p.textContent = title;
    div.appendChild(p);
}

function renderBoard() {
    clearBoard();

    for(const task of tasks) {
        if(task.status === "to-do") {
            renderTask(task.title, todoDiv);
        } else if(task.status === "in-progress") {
            renderTask(task.title, progressDiv);
        } else if(task.status === "done") {
            renderTask(task.title, doneDiv);
        }
    }
}

renderBoard();