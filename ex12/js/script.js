const greeting = document.querySelector("#loi-chao");
const weekdayText = document.querySelector(".thu");
const dayText = document.querySelector(".ngay");
const monthText = document.querySelector(".thang");
const yearText = document.querySelector(".nam");
const form = document.querySelector("#form-lich");
const error = document.querySelector("#date-error");
const weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function showDate(date) {
  yearText.textContent = date.getFullYear();
  monthText.textContent = "Tháng " + (date.getMonth() + 1);
  dayText.textContent = date.getDate();
  weekdayText.textContent = weekday.format(date);
}

const now = new Date();
function refreshGreeting() {
  const hour = new Date().getHours();
  const period = hour < 12 ? "sáng" : hour < 18 ? "chiều" : "tối";
  greeting.textContent = "Chào buổi " + period + "!";
}
refreshGreeting();
setInterval(refreshGreeting, 60000);
document.addEventListener("visibilitychange", refreshGreeting);

form.elements.day.value = now.getDate();
form.elements.month.value = now.getMonth() + 1;
form.elements.year.value = now.getFullYear();
showDate(now);

form.addEventListener("input", () => {
  form.elements.day.removeAttribute("aria-invalid");
  error.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const day = form.elements.day.valueAsNumber;
  const month = form.elements.month.valueAsNumber;
  const year = form.elements.year.valueAsNumber;
  // setFullYear keeps years 1–99 from being interpreted as 1901–1999.
  const date = new Date(2000, 0, 1, 12);
  date.setFullYear(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    form.elements.day.setAttribute("aria-invalid", "true");
    form.elements.day.focus();
    error.textContent = "Ngày không tồn tại trong tháng và năm đã nhập.";
    return;
  }

  form.elements.day.removeAttribute("aria-invalid");
  error.textContent = "";
  showDate(date);
});
