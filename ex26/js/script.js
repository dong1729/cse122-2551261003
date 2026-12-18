const form = document.querySelector("#frmClb"),
  result = document.querySelector("#ketQua");
const nameInput = form.querySelector("#hoTen"),
  idInput = form.querySelector("#maSv");
function hide() {
  result.classList.add("d-none");
  result.textContent = "";
}
form.addEventListener("input", (e) => {
  hide();
  e.target.setCustomValidity("");
});
form.addEventListener("reset", () => {
  hide();
  [nameInput, idInput].forEach((input) => input.setCustomValidity(""));
  form.classList.remove("was-validated");
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  for (const field of [nameInput, idInput])
    field.setCustomValidity(field.value.trim() ? "" : "Không được để trống");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  result.textContent =
    "Đăng ký thành công: " +
    nameInput.value.trim() +
    " (" +
    idInput.value.trim() +
    " - " +
    form.querySelector("#lop").value +
    ") | Kỹ năng: " +
    form.elements.kn.value;
  result.classList.remove("d-none");
});
