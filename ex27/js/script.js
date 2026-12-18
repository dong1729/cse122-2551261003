const dialog = document.querySelector("#md");
function showDetails(button) {
  dialog.querySelector("#mdTitle").textContent = button.dataset.title;
  dialog.querySelector("#mdBody").textContent = button.dataset.info;
}
dialog.addEventListener("show.bs.dialog", (event) => {
  if (event.relatedTarget) showDetails(event.relatedTarget);
});
document
  .querySelectorAll("[data-title]")
  .forEach((button) =>
    button.addEventListener("click", () => showDetails(button)),
  );
