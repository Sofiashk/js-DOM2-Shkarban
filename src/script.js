const gallery = document.getElementById("gallery");
const loadMore = document.getElementById("loadMore");
const clearBtn = document.getElementById("clear");
const removeLast = document.getElementById("removeLast");
const reverseBtn = document.getElementById("reverse");
const fileInput = document.getElementById("fileInput");

let images = [];
const render = () => {
  gallery.innerHTML = "";
  images.forEach((img) => {
    const card = document.createElement("div");
    card.className = "card";
    const imageEl = document.createElement("img");
    imageEl.src = img.src;
    imageEl.alt = img.name || "image";
    card.appendChild(imageEl);
    gallery.appendChild(card);
  });
};

const addRandomImages = (count = 4) => {
  for (let i = 0; i < count; i++) {
    const seed = Math.random().toString(36).substring(2, 10);
    images.push({
      src: `https://picsum.photos/seed/${seed}/600/400`,
      name: `Random ${seed}`,
    });
  }
  render();
};
loadMore.addEventListener("click", () => addRandomImages(4));
clearBtn.addEventListener("click", () => {
  images = [];
  render();
});
removeLast.addEventListener("click", () => {
  images.pop();
  render();
});
reverseBtn.addEventListener("click", () => {
  images.reverse();
  render();
});
fileInput.addEventListener("change", async (e) => {
  for (const f of Array.from(e.target.files).filter((f) =>
    f.type.startsWith("image/")
  )) {
    const reader = new FileReader();
    reader.onload = () => {
      images.push({ src: reader.result, name: f.name });
      render();
    };
    reader.readAsDataURL(f);
  }
  fileInput.value = "";
});
window.addEventListener("DOMContentLoaded", () => addRandomImages(4));
