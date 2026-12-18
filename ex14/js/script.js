const wonders = [
  { name: "Vịnh Hạ Long", image: "1-vinh-ha-long.jpg", description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh." },
  { name: "Hang Sơn Đoòng", image: "2-son-doong.jpg", description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình." },
  { name: "Thác Bản Giốc", image: "3-thac-ban-gioc.jpg", description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng." },
  { name: "Fansipan", image: "4-fansipan.jpg", description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai." },
  { name: "Đồng bằng sông Cửu Long", image: "5-mekong.jpg", description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam." },
  { name: "Động Phong Nha", image: "6-phong-nha.jpg", description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới." }
];

const gallery = document.querySelector(".luoi-ky-quan");
wonders.forEach(({ name, image, description }, index) => {
  const card = document.createElement("article");
  card.tabIndex = 0;
  card.className = "the";
  const photo = document.createElement("img");
  photo.width = 320;
  photo.height = 150;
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
  gallery.append(card);
});
