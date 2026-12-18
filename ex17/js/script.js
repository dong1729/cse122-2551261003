const form = document.querySelector("form"),
  fields = [...form.querySelectorAll("input")],
  statusLine = form.querySelector("output");
const rules = [
  (v) => ([...v.trim()].length >= 2 ? "" : "Nhập ít nhất 2 ký tự"),
  (v) =>
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(v) && fields[1].validity.valid
      ? ""
      : "Email không đúng định dạng",
  (v) => (v.trim() && [...v].length >= 6 ? "" : "Mật khẩu cần ít nhất 6 ký tự"),
  (v) => (v && v === fields[2].value ? "" : "Mật khẩu xác nhận không khớp"),
];
function validate(field, i) {
  const message = rules[i](field.value),
    state = message ? "loi" : "ok",
    hint = field.nextElementSibling;
  field.className = state;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  hint.className = "tb " + state;
  hint.textContent = message ? "✗ " + message : "✓ Hợp lệ";
  return !message;
}
fields.forEach((field, i) =>
  field.addEventListener("input", () => {
    statusLine.value = "";
    validate(field, i);
    if (i === 2 && (fields[3].value || fields[3].className)) validate(fields[3], 3);
  }),
);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusLine.value = "";
  const invalid = fields.map(validate).indexOf(false);
  if (invalid >= 0) fields[invalid].focus();
  else
    statusLine.value =
      "Dữ liệu hợp lệ. Đây là bản thực hành, chưa tạo tài khoản.";
});
