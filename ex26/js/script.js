function initClub() {
  const form = document.querySelector("#frmClb");
  const result = document.querySelector("#ketQua");
  if (!form || !result) return;
  const nameInput = form.querySelector("#hoTen");
  const idInput = form.querySelector("#maSv");
  const email = form.querySelector("#email");
  const group = form.querySelector("#lop");
  if (!nameInput || !idInput || !email || !group || !form.elements.kn) return;
  form.addEventListener("invalid", (event) => {
    hide();
    event.target.setAttribute("aria-invalid", "true");
  }, true);
  function hide() {
    result.classList.add("d-none");
    result.textContent = "";
  }
  form.addEventListener("input", (e) => {
    hide();
    e.target.setCustomValidity("");
    e.target.removeAttribute("aria-invalid");
  });
  form.addEventListener("reset", () => {
    hide();
    [nameInput, idInput, email].forEach((input) => input.setCustomValidity(""));
    form.querySelectorAll("[aria-invalid]").forEach(field => field.removeAttribute("aria-invalid"));
    form.classList.remove("was-validated");
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    for (const field of [nameInput, idInput])
      field.setCustomValidity(field.value.trim() ? "" : "Không được để trống");
    const local = email.value.split("@")[0];
    const valid = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.value)
      && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..");
    email.setCustomValidity(email.value && !valid ? "Nhập email đầy đủ, ví dụ sv@tlu.edu.vn" : "");
    for (const field of form.elements) {
      if (field.willValidate) field.setAttribute("aria-invalid", String(!field.validity.valid));
    }
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      form.reportValidity();
      return;
    }
    const name = nameInput.value.trim();
    const id = idInput.value.trim();
    result.textContent = `Đăng ký thành công: ${name} (${id} - ${group.value}) | Kỹ năng: ${form.elements.kn.value}`;
    result.classList.remove("d-none");
  });
}

initClub();
