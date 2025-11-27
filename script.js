const newTaskTitleInput = document.getElementById("title");
const newTaskCategoryInput = document.getElementById("category");
const newTaskDescriptionInput = document.getElementById("description");
const newTaskSubmitButton = document.getElementById("submit-btn");
const tasksDisplay = document.getElementById("list");

let tasksArray = [];
let nextId = 1;

function addNewTask() {
  const newTaskTitle = newTaskTitleInput.value.trim();
  if (newTaskTitle === "") return;
  const newTaskDescription = newTaskDescriptionInput.value;
  const newTaskCategory = newTaskCategoryInput.value;
  const tasksObject = {
    id: nextId,
    title: newTaskTitle,
    category: newTaskCategory,
    description: newTaskDescription,
    date: new Date().toLocaleString("fr-FR"),
  };
  tasksArray.push(tasksObject);
  nextId++;
  saveNewTask();
  displayNewTask(tasksObject);
  newTaskTitleInput.value = "";
  newTaskCategoryInput.value = "Général";
  newTaskDescriptionInput.value = "";
}

function deleteTask(tasksObjectId) {
  if (confirm("Voulez-vous vraiment supprimer cette tâche")) {
    tasksArray = tasksArray.filter((task) => task.id != tasksObjectId);
    saveNewTask();
    console.log(tasksArray);
    loadNewTask();
  }
}

function modifyTask(tasksObjectId) {
  const task = tasksArray.find((t) => t.id === tasksObjectId);
  if (!task) return;
  newTaskTitleInput.value = task.title;
  newTaskCategoryInput.value = task.category;
  newTaskDescriptionInput.value = task.description;
  editingTaskId = task.id;
  newTaskSubmitButton.textContent = "Mettre à jour";
  newTaskSubmitButton.disabled = false;
}

function displayNewTask(tasksObject) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("todo");
  taskDiv.innerHTML = `<h3>${escapeHTML(tasksObject.title)}</h3>
        <div class="meta">
          <span class="chip">${escapeHTML(tasksObject.category)}</span>
          <span>créé le ${escapeHTML(tasksObject.date)}</span>
        </div>
        <div class="button-row">
          <button class="btn-secondary" data-act="show" onclick="showTaskDescription(${
            tasksObject.id
          })">Afficher</button>
          <button class="btn-warning" data-act="edit" onclick="modifyTask(${
            tasksObject.id
          })">Modifier</button>
          <button class="btn-danger " data-act="del" onclick="deleteTask(${
            tasksObject.id
          })"">Supprimer</button>
        </div>`;
  tasksDisplay.appendChild(taskDiv);
}

function saveNewTask() {
  localStorage.setItem("tasksArray", JSON.stringify(tasksArray));
}

function loadNewTask() {
  tasksDisplay.innerHTML = "";

  const tasksString = localStorage.getItem("tasksArray");
  if (!tasksString) return;
  tasksArray = JSON.parse(tasksString);
  console.log(tasksArray);
  tasksArray.forEach(function (task) {
    if (task.id >= nextId) {
      nextId = task.id + 1;
    }
    displayNewTask(task);
  });
}

function showTaskDescription(taskObjectId) {
  const task = tasksArray.find((t) => t.id === taskObjectId);
  if (!task) return;
  alert("Description : " + task.description);
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

newTaskSubmitButton.addEventListener("click", function (e) {
  e.preventDefault();
  addNewTask();
});
loadNewTask();
