function initRegistration() {
  const form = document.querySelector(".the-dk");
  if (!form) return;
  const fields = ["name", "email", "password", "confirm"].map((id) =>
    form.querySelector("#" + id),
  );
  const status = form.querySelector("output");
  if (!status || fields.some((field) => !field?.nextElementSibling)) return;
  const [, email, password, confirm] = fields;
  function validEmail(value) {
    const [local] = value.split("@");
    return (
      email.validity.valid &&
      !local.startsWith(".") &&
      !local.endsWith(".") &&
      !local.includes("..") &&
      /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value)
    );
  }
  const rules = {
    name: (v) =>
      [...v.trim().normalize("NFC")].length >= 2
        ? ""
        : "Họ và tên cần ít nhất 2 ký tự",
    email: (v) => (validEmail(v) ? "" : "Email không đúng định dạng"),
    password: (v) =>
      [...v].length >= 6 ? "" : "Mật khẩu cần ít nhất 6 ký tự",
    confirm: (v) =>
      v === password.value ? "" : "Mật khẩu xác nhận không khớp",
  };
  function validate(field) {
    const message = field.value.trim()
      ? rules[field.id](field.value)
      : field.value ? "Không được chỉ nhập khoảng trắng" : "Không được để trống";
    const invalid = Boolean(message),
      hint = field.nextElementSibling;
    field.classList.toggle("loi", invalid);
    field.classList.toggle("ok", !invalid);
    field.setAttribute("aria-invalid", String(invalid));
    hint.className = invalid ? "tb loi" : "tb ok";
    hint.textContent = invalid ? `✗ ${message}` : "✓ Hợp lệ";
    return !invalid;
  }
  fields.forEach((field) =>
    field.addEventListener("input", () => {
      status.value = "";
      validate(field);
      if (
        field === password &&
        (confirm.value || confirm.hasAttribute("aria-invalid"))
      )
        validate(confirm);
    }),
  );
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.value = "";
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) invalid[0].focus();
    else
      status.value =
        "Dữ liệu hợp lệ. Đây là bản thực hành, chưa tạo tài khoản.";
  });
}
initRegistration();
