/*
  Tasks:
  - Adding a task when click to Add button
    - check if there is a no value alert message "You must add a value"
    - check if there is a value then create list item and add that list item to ul
  - clear input after adding a new task
  - onClick to circle let task to be checked/unchecked
  - onClick to x icon remove a task
  - Add functionality when click enter it will add a new task
  - Save tasks in the local storage
*/

const input    = document.getElementById("input-task");  // من HTML ديالك
const addBtn   = document.querySelector(".btn");          // من HTML ديالك
const taskList = document.getElementById("task-list");    // من HTML ديالك

// ─── Load tasks from localStorage on page load ───────────────────────────────
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];

  // إذا ما كاين والو في localStorage، نحذفو الـ li الثابتة من HTML
  if (saved.length > 0) {
    taskList.innerHTML = "";
    saved.forEach(({ text, done }) => createTask(text, done));
  } else {
    // نضيفو circle و x لـ li الثابتة لي موجودة في HTML
    document.querySelectorAll("#task-list li").forEach(li => {
      const text = li.childNodes[0].textContent.trim();
      li.innerHTML = ""; // نمسحو المحتوى القديم
      buildLiContent(li, text, false);
    });
    saveTasks();
  }
}

// ─── بناء محتوى الـ li (circle + text + x) ──────────────────────────────────
function buildLiContent(li, text, done) {
  if (done) li.classList.add("done");

  // زر الـ circle
  const circle = document.createElement("button");
  circle.classList.add("circle");
  circle.innerHTML = "&#10003;";
  circle.setAttribute("aria-label", "Toggle task");
  circle.addEventListener("click", () => {
    li.classList.toggle("done");
    saveTasks();
  });

  // النص
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = text;

  // زر الـ x
  const removeBtn = document.createElement("span");
  removeBtn.classList.add("remove");
  removeBtn.innerHTML = "&times;";
  removeBtn.setAttribute("aria-label", "Remove task");
  removeBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(circle);
  li.appendChild(span);
  li.appendChild(removeBtn);
}

// ─── Create a single <li> task element ───────────────────────────────────────
function createTask(text, done = false) {
  const li = document.createElement("li");
  buildLiContent(li, text, done);
  taskList.appendChild(li);
}

// ─── Save all current tasks to localStorage ──────────────────────────────────
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.querySelector(".task-text").textContent,
      done: li.classList.contains("done"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ─── Add task logic ───────────────────────────────────────────────────────────
function addTask() {
  const text = input.value.trim();

  if (!text) {
    alert("You must add a value");
    return;
  }

  createTask(text);
  saveTasks();
  input.value = "";
  input.focus();
}

// ─── Events ──────────────────────────────────────────────────────────────────
addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// ─── Init ─────────────────────────────────────────────────────────────────────
loadTasks();