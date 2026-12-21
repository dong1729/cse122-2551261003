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

// Duyệt hiệu ứng trong nhóm bằng bàn phím.
buttons.forEach((button, index) => {
  button.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const next = buttons[(index + step + buttons.length) % buttons.length];
    next.focus();
    selectEffect(next);
  });
});
