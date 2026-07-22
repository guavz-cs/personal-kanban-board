const STATUS = {
    TODO: "to-do",
    IN_PROGRESS: "in-progress",
    DONE: "done"
};

let tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        status: STATUS.TODO
    }, 
    {
        id: 2,
        title: "Build Portfolio",
        status: STATUS.IN_PROGRESS
    },
    {
        id: 3,
        title: "Learn Git",
        status: STATUS.DONE
    }
];

const todoDiv = document.getElementById("todo-list");
const progressDiv = document.getElementById("progress-list");
const doneDiv = document.getElementById("done-list");
const input = document.getElementById("task");
const addBtn = document.getElementById("add");

const columns = {
    "to-do": todoDiv,
    "in-progress": progressDiv,
    "done": doneDiv
};

function validInput(title) {
    if(title.trim() === ""){
        alert("Task title cannot be empty, please enter a title.");
        return false;
    }
    return true;
}

function handleAdd() {
    const title = input.value.trim();
    const isValid = validInput(title);
    const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
    if(!isValid){
        return;
    }
    tasks.push({
        id: maxId + 1,
        title: title,
        status: "to-do"
    });
    input.value = "";
    renderBoard();
}

function handleDelete(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderBoard();
}

function handleMove(id, newStatus) {
    const task = tasks.find(task => task.id === id);
    if(!task)
        return;

    task.status = newStatus;
    renderBoard();
}

addBtn.addEventListener("click", handleAdd);

function clearBoard() {
    todoDiv.innerHTML = "";
    progressDiv.innerHTML = "";
    doneDiv.innerHTML = "";
}

function createButton(text, onClick){
    const button = document.createElement("button");
    button.textContent = text;
    if(typeof onClick === "function"){
        button.addEventListener("click", onClick);
    }
    return button;
}

function renderTask(task, div) {
    const taskCard = document.createElement("div");
    const p = document.createElement("p");
    p.textContent = task.title;

    const btnDelete = createButton("Delete", () => handleDelete(task.id));
    const btnTodo = createButton("To Do", () => handleMove(task.id, "to-do"));
    const btnProgress = createButton("In Progress", () => handleMove(task.id, "in-progress"));
    const btnDone = createButton("Done", () => handleMove(task.id, "done"));

    if(task.status === STATUS.TODO) {
        taskCard.append(p, btnProgress, btnDelete);
    } else if(task.status === STATUS.IN_PROGRESS) {
        taskCard.append(p, btnTodo, btnDelete, btnDone);
    } else if(task.status === STATUS.DONE) {
        taskCard.append(p, btnProgress, btnDelete);
    }

    div.appendChild(taskCard);
}

function renderBoard() {
    clearBoard();

    for(const task of tasks) {
        renderTask(task, columns[task.status]);
    }
}

renderBoard();