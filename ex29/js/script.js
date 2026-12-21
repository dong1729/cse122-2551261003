const links = [...document.querySelectorAll(".pagination .page-link")];
const status = document.querySelector("#page-status");
const last = links.length - 2;
let page = 1;
function update() {
  links.forEach((link, i) => {
    const selected = i === page,
      disabled = (i === 0 && page === 1) || (i === last + 1 && page === last);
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
    if (link.getAttribute("aria-disabled") === "true") return;
    page = Math.max(
      1,
      Math.min(last, i === 0 ? page - 1 : i === last + 1 ? page + 1 : i),
    );
    update();
    if (link.tabIndex < 0) links[page].focus();
    if (status) status.textContent = "Trang " + page + " trên " + last;
  }),
);
update();
