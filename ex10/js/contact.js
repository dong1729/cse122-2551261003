const form = document.querySelector("#contact-form");
const status = document.querySelector("#contact-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Thông tin hợp lệ. Đây là biểu mẫu thực hành.";
});

form.addEventListener("reset", () => {
  status.textContent = "";
});
