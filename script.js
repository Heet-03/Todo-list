const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-new-task");

let dragElement = null;

// ======================
// UPDATE COUNTS
// ======================

function updateCounts() {
  document.querySelectorAll(".task-coloum").forEach(col => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".Heading .right");

    if (count) {
      count.innerText = tasks.length;
    }
  });
}

// ======================
// SAVE TASKS
// ======================

function saveTasks() {
  let tasksData = {};

  document.querySelectorAll(".task-coloum").forEach(col => {
    const tasks = col.querySelectorAll(".task");

    tasksData[col.id] = Array.from(tasks).map(t => ({
      title: t.querySelector("h1").innerText,
      desc: t.querySelector("p").innerText
    }));
  });

  localStorage.setItem("tasks", JSON.stringify(tasksData));

  console.log("Saved Data:");
  console.log(tasksData);
}

// ======================
// DRAG EVENTS
// ======================

function addDragEvent(task) {
  task.addEventListener("dragstart", () => {
    dragElement = task;
  });
}

// ======================
// DELETE EVENTS
// ======================

function addDeleteEvent(task) {
  const btn = task.querySelector("button");

  btn.addEventListener("click", () => {
    task.remove();

    updateCounts();
    saveTasks();
  });
}

// ======================
// COLUMN EVENTS
// ======================

function addDragEventOnColumn(column) {
  column.addEventListener("dragenter", e => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", e => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", e => {
    e.preventDefault();
  });

  column.addEventListener("drop", e => {
    e.preventDefault();

    if (dragElement) {
      column.appendChild(dragElement);
    }

    column.classList.remove("hover-over");

    updateCounts();
    saveTasks();
  });
}

document.querySelectorAll(".task-coloum").forEach(column => {
  addDragEventOnColumn(column);
});

// ======================
// EXISTING TASKS
// ======================

document.querySelectorAll(".task").forEach(task => {
  addDragEvent(task);
  addDeleteEvent(task);
});

// ======================
// MODAL
// ======================

toggleModalButton.addEventListener("click", () => {
  modal.classList.add("active");
});

modalBg.addEventListener("click", () => {
  modal.classList.remove("active");
});

// ======================
// CREATE TASK FUNCTION
// ======================

function createTask(title, desc, column) {
  const div = document.createElement("div");

  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
    <div class="task-title">
      <h1>${title}</h1>
      <p>${desc}</p>
      <button>Delete</button>
    </div>
  `;

  addDragEvent(div);
  addDeleteEvent(div);

  column.appendChild(div);
}

// ======================
// ADD TASK
// ======================

addTaskButton.addEventListener("click", () => {
  const taskTitle = document.querySelector("#task-title-input").value.trim();
  const taskDesc = document.querySelector("#task-desc-input").value.trim();

  if (!taskTitle) {
    alert("Please enter task title");
    return;
  }

  createTask(taskTitle, taskDesc, todo);

  updateCounts();
  saveTasks();

  document.querySelector("#task-title-input").value = "";
  document.querySelector("#task-desc-input").value = "";

  modal.classList.remove("active");
});

// ======================
// LOAD TASKS (DYNAMIC)
// ======================

function loadTasks() {
  if (!localStorage.getItem("tasks")) return;

  const data = JSON.parse(localStorage.getItem("tasks"));

  
  console.log("Loaded Data:");
  console.log(data);

  // Remove default tasks
  document.querySelectorAll(".task").forEach(task => {
    task.remove();
  });

  for (const col in data) {
    const column = document.querySelector(`#${col}`);

    if (!column) continue;

    data[col].forEach(task => {
      createTask(task.title, task.desc, column);
    });
  }

  updateCounts();
}

// ======================
// INITIAL LOAD
// ======================

loadTasks();
updateCounts();