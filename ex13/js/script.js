const clock = document.querySelector("#dong-ho");
const digits = [...clock.querySelectorAll(".chu-so")];
const greeting = document.querySelector("#loi-chao");

const digitPaths = Array.from({ length: 10 }, (_, digit) => {
  const path = "images/0" + digit + ".gif";
  new Image().src = path;
  return path;
});

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const parts = [hours, now.getMinutes(), now.getSeconds()];
  const values = parts.flatMap((part) => [Math.floor(part / 10), part % 10]);

  digits.forEach((image, index) => {
    const path = digitPaths[values[index]];
    if (image.getAttribute("src") !== path) image.src = path;
  });

  const time = parts.map((part) => String(part).padStart(2, "0")).join(":");
  clock.setAttribute("aria-label", "Giờ địa phương " + time);
  const period = hours < 12 ? "sáng" : hours < 18 ? "chiều" : "tối";
  const message = "Chào buổi " + period + "!";
  if (greeting.textContent !== message) greeting.textContent = message;
}

let timer;
function syncClock() {
  clearInterval(timer);
  if (document.hidden) return;
  updateClock();
  timer = setInterval(updateClock, 1000);
}

document.addEventListener("visibilitychange", syncClock);
syncClock();
