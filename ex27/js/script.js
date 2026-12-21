function initDetails() {
  const dialog = document.querySelector("#md");
  if (!dialog) return;
  const title = dialog.querySelector("#mdTitle");
  const body = dialog.querySelector("#mdBody");

  if (!body || !title) return;
  function showDetails(button) {
    if (!button?.dataset.title || !button.dataset.info) return;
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
}

initDetails();
