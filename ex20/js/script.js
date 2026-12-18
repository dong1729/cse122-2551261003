const photo = document.querySelector("img"),
  buttons = document.querySelectorAll(".thanh-nut button");
buttons.forEach((button) =>
  button.addEventListener("click", () => {
    photo.dataset.effect = button.textContent;
    buttons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
  }),
);
