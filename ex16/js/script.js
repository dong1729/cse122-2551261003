const form = document.querySelector("form"),
  field = form.querySelector("input"),
  list = document.querySelector("ul");
const tasks = [
  "Đọc chương HTML5 cơ bản",
  "Làm bài tập CSS Grid",
  "Quay video OBS nộp bài",
].map((name, i) => ({ name, done: i === 0 }));
function count() {
  document.querySelector("footer").textContent =
    "Còn " +
    tasks.filter((task) => !task.done).length +
    " việc chưa hoàn thành";
}
function add(task) {
  const row = document.createElement("li"),
    label = document.createElement("label"),
    box = document.createElement("input"),
    title = document.createElement("span"),
    remove = document.createElement("button");
  box.type = "checkbox";
  box.className = "o-kiem";
  box.checked = task.done;
  title.className = "ten-viec";
  title.textContent = task.name;
  remove.type = "button";
  remove.className = "nut-xoa";
  remove.textContent = "Xoá";
  remove.setAttribute("aria-label", "Xoá " + task.name);
  row.classList.toggle("done", task.done);
  box.addEventListener("change", () => {
    task.done = box.checked;
    row.classList.toggle("done", task.done);
    count();
  });
  remove.addEventListener("click", () => {
    tasks.splice(tasks.indexOf(task), 1);
    row.remove();
    count();
    field.focus();
  });
  label.append(box, title);
  row.addEventListener("click", (event) => {
    if (event.target === row) box.click();
  });
  row.append(label, remove);
  list.append(row);
}
tasks.forEach(add);
count();
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = field.value.trim();
  if (!name) {
    field.value = "";
    field.reportValidity();
    return;
  }
  const task = { name, done: false };
  tasks.push(task);
  add(task);
  count();
  form.reset();
  field.focus();
});
