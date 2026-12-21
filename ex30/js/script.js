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
const menu = document.querySelectorAll(".nav-link");
menu.forEach((link) =>
  link.addEventListener("click", () => {
    menu.forEach((item) => {
      const current = item === link;
      for (const token of ["active", "bg-primary", "rounded"])
        item.classList.toggle(token, current);
      item.classList.toggle("fg-opacity-50", !current);
      if (current) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  }),
);
