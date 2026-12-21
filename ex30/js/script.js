const tasks = document.querySelector("#tasks");
const form = document.querySelector("#new"),
  field = document.querySelector("#title");
function addTask(e) {
  e.preventDefault();
  if (!tasks || !field) return;
  if (!field.value.trim()) {
    field.value = "";
    field.reportValidity();
    return;
  }
  const task = document.createElement("li");
  task.textContent = field.value.trim();
  tasks.append(task);
  form.reset();
  form.hidePopover();
  tasks.focus();
}
form?.addEventListener("submit", addTask);
const menu = document.querySelectorAll(".sidebar .nav-link");

function syncMenu() {
  const hash = location.hash || "#overview";
  menu.forEach((link) => {
    const current = link.hash === hash;
    for (const token of ["active", "bg-primary", "rounded"]) {
      link.classList.toggle(token, current);
    }
    link.classList.toggle("fg-opacity-50", !current);
    if (current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("hashchange", syncMenu);
syncMenu();
