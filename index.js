const list = document.querySelector(".task_list");
const input = document.querySelector("#new_task");
const addBtn = document.querySelector("#submit_btn");
const filterButtons = document.querySelectorAll(".filters .btn");
const noMsg = document.querySelector(".no");
const clearCompletedBtn = document.querySelector(".clear-completed");
const taskCount = document.querySelector(".task-count");

let tasks = [];
let filterType = "All";
let id = 1;

const ListItem = (item) => {
  return `
    <li class="item">
      <input class="checkbox" type="checkbox" ${item.isDone ? "checked" : ""} />
      <p class="${item.isDone ? "done" : ""}">${item.text}</p>
      <button class="delete-btn">Delete</button>
    </li>
  `;
};

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({
    id: id++,
    text: text,
    isDone: false,
  });
  input.value = "";
  render();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("chosen"));
    btn.classList.add("chosen");
    if (btn.classList.contains("all")) filterType = "All";
    else if (btn.classList.contains("active")) filterType = "Active";
    else filterType = "Completed";
    render();
  });
});

const render = () => {
  const visibleTasks = tasks.filter((item) => {
    if (filterType === "All") return true;
    if (filterType === "Active") return !item.isDone;
    return item.isDone;
  });
  list.innerHTML = visibleTasks.map(ListItem).join("");
  noMsg.style.display = tasks.length === 0 ? "block" : "none";
  const progressSection = document.querySelector(".progress");
  if (tasks.length === 0) {
    progressSection.style.display = "none";
  } else {
    progressSection.style.display = "flex";
    updateProgress();
  }
  addListeners();
};

const addListeners = () => {
  const deleteBtns = document.querySelectorAll(".delete-btn");
  const checkboxes = document.querySelectorAll(".checkbox");
  deleteBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const visibleTasks = tasks.filter((item) => {
        if (filterType === "All") return true;
        if (filterType === "Active") return !item.isDone;
        return item.isDone;
      });
      const toDelete = visibleTasks[index].id;
      tasks = tasks.filter((t) => t.id !== toDelete);
      render();
    });
  });

  checkboxes.forEach((checkbox, index) => {
    const visibleTasks = tasks.filter((item) => {
      if (filterType === "All") return true;
      if (filterType === "Active") return !item.isDone;
      return item.isDone;
    });
    checkbox.addEventListener("change", () => {
      const changedId = visibleTasks[index].id;
      tasks = tasks.map((t) =>
        t.id === changedId ? { ...t, isDone: checkbox.checked } : t
      );
      render();
    });
  });
};

const updateProgress = () => {
  const completed = tasks.filter((t) => t.isDone).length;
  const total = tasks.length;
  taskCount.textContent = `${completed} of ${total} tasks completed`;
};
clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.isDone);
  render();
});
