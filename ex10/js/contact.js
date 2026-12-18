const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#contact-status");

const fields = [form.querySelector("#full-name"), form.querySelector("#message")];

form.addEventListener("input", (event) => {
  feedback.textContent = "";
  if (fields.includes(event.target)) event.target.setCustomValidity("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const field of fields) {
    if (!field.value.trim()) {
      field.setCustomValidity("Vui lòng nhập nội dung khác khoảng trắng.");
      field.reportValidity();
      return;
    }
  }
  feedback.textContent = "Thông tin hợp lệ. Đây là biểu mẫu thực hành.";
});

form.addEventListener("reset", () => {
  fields.forEach((field) => field.setCustomValidity(""));
  feedback.textContent = "";
});
