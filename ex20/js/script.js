const photo = document.querySelector(".khung-anh img");
const buttons = document.querySelectorAll(".thanh-nut button");

function selectEffect(button) {
  if (!photo) return;
  photo.dataset.effect = button.textContent.trim();
  buttons.forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => selectEffect(button));
});
