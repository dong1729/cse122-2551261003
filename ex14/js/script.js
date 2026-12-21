function createCard({ name, image, width, height, description }, index) {
  const card = document.createElement("article");
  card.tabIndex = 0;
  card.className = "the";
  const photo = document.createElement("img");
  photo.width = width;
  photo.height = height;
  photo.decoding = "async";
  if (index >= 3 && window.matchMedia("(max-width: 540px)").matches) {
    photo.loading = "lazy";
  }
  photo.src = "images/" + image;
  photo.alt = name;
  const heading = document.createElement("h2");
  heading.id = "wonder-" + (index + 1);
  card.setAttribute("aria-labelledby", heading.id);
  heading.textContent = (index + 1) + ". " + name;
  const text = document.createElement("p");
  text.textContent = description;
  card.append(photo, heading, text);
  return card;
}

function renderGallery(gallery, items) {
  if (!gallery) return;
  if (!Array.isArray(items) || !items.length) {
    gallery.textContent = "Chưa có dữ liệu kỳ quan.";
    return;
  }
  gallery.replaceChildren(...items.map(createCard));
}

renderGallery(document.querySelector(".luoi-ky-quan"),
  typeof wonders === "undefined" ? [] : wonders);
