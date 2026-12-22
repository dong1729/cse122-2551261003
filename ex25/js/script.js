const menu = document.querySelector("#menu");
const links = menu?.querySelectorAll(".nav-link") ?? [];

function updateNavigation() {
  const target = location.hash || "#home";
  for (const link of links) {
    const current = link.hash === target;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

menu?.addEventListener("click", (event) => {
  const link = event.target.closest(".nav-link");
  if (!link || !menu.matches(":modal")) return;
  menu.addEventListener("close", () => {
    const target = document.getElementById(link.hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView();
  }, { once: true });
  menu.querySelector(".btn-close")?.click();
});
window.addEventListener("hashchange", updateNavigation);
updateNavigation();
