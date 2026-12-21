function initTheme() {
  const toggle = document.querySelector(".cong-gat");
  if (!toggle) return;
  const status = document.querySelector("#theme-status");
  function theme(dark) {
    document.body.classList.toggle("toi", dark);
    if (status) {
      status.textContent = dark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
    }
    toggle.setAttribute("aria-checked", String(dark));
  }
  const preference = matchMedia("(prefers-color-scheme: dark)");
  theme(preference.matches);

  function followSystem(event) {
    theme(event.matches);
  }
  preference.addEventListener("change", followSystem);
  toggle.addEventListener("click", () => {
    preference.removeEventListener("change", followSystem);
    theme(!document.body.classList.contains("toi"));
  });
}

initTheme();
