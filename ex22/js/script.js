const toggle = document.querySelector(".cong-gat");
function theme(dark) {
  document.body.classList.toggle("toi", dark);
  toggle.setAttribute("aria-checked", String(dark));
}
theme(matchMedia("(prefers-color-scheme: dark)").matches);
toggle.addEventListener("click", () =>
  theme(!document.body.classList.contains("toi")),
);
