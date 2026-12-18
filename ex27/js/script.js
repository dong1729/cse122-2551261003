const dialog = document.querySelector("#md");
const title = dialog.querySelector("#mdTitle");
const body = dialog.querySelector("#mdBody");

function showDetails(button) {
  title.textContent = button.dataset.title;
  body.textContent = button.dataset.info;
}
dialog.addEventListener("show.bs.dialog", (event) => {
  if (event.relatedTarget) showDetails(event.relatedTarget);
});
document
  .querySelectorAll("[data-title]")
  .forEach((button) =>
    button.addEventListener("click", () => showDetails(button)),
  );
