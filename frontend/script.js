// ===============================
// SELETORES -- 
// ===============================

const form = document.querySelector(".add-task-form");
const input = document.querySelector(".add-task-input");
const tasksContainer = document.querySelector(".tasks");
const filterButtons = document.querySelectorAll(".filter-btn");
const statsNumbers = document.querySelectorAll(".card-number");

// ===============================
// ESTADO DA APLICAÇÃO
// ===============================

let tasks = [];
let currentFilter = "todas";

// ===============================
// ADICIONAR TAREFA
// ===============================

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false,
  });

  input.value = "";
  renderTasks();
}
s
// ===============================
// RENDERIZAR TAREFAS
// ===============================

function renderTasks() {
  tasksContainer.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "ativas") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  if (currentFilter === "completas") {
    filteredTasks = tasks.filter(task => task.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
      <span class="task-text">${task.text}</span>
    `;

    // Checkbox
    const checkbox = li.querySelector(".task-checkbox");

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    // Remover tarefa (duplo clique)
    li.addEventListener("dblclick", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    tasksContainer.appendChild(li);
  });

  updateStats();
}

// ===============================
// ATUALIZAR CARDS
// ===============================

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;

  statsNumbers[0].textContent = total;
  statsNumbers[1].textContent = active;
  statsNumbers[2].textContent = completed;
}

// ===============================
// FILTROS
// ===============================

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const text = button.textContent.toLowerCase();

    if (text.includes("todas")) currentFilter = "todas";
    if (text.includes("ativas")) currentFilter = "ativas";
    if (text.includes("completas")) currentFilter = "completas";

    renderTasks();
  });
});

// ===============================
// EVENTOS
// ===============================

form.addEventListener("submit", e => {
  e.preventDefault();
  addTask();
});

// ===============================
// INICIALIZAÇÃO
// ===============================

renderTasks();