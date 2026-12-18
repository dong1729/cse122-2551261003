const links = [...document.querySelectorAll(".page-link")];
let page = 1;
function update() {
  links.forEach((link, i) => {
    const selected = i === page,
      disabled = (i === 0 && page === 1) || (i === 4 && page === 3);
    link.parentElement.classList.toggle("active", selected);
    link.parentElement.classList.toggle("disabled", disabled);
    link.setAttribute("aria-disabled", String(disabled));
    link.tabIndex = disabled ? -1 : 0;
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
links.forEach((link, i) =>
  link.addEventListener("click", (e) => {
    e.preventDefault();
    page = Math.max(
      1,
      Math.min(3, i === 0 ? page - 1 : i === 4 ? page + 1 : i),
    );
    update();
  }),
);
update();
