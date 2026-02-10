const gallery = document.getElementById("gallery");
const loadMore = document.getElementById("loadMore");
const clearBtn = document.getElementById("clear");
const removeLast = document.getElementById("removeLast");
const reverseBtn = document.getElementById("reverse");

let images = [];

const render = () => {
  gallery.innerHTML = "";

  images.forEach((img) => {
    const card = document.createElement("div");
    card.className = "card";

    const imageEl = document.createElement("img");
    imageEl.src = img.download_url;

    card.appendChild(imageEl);
    gallery.appendChild(card);
  });
};

const fetchImages = async (count = 4) => {
  const page = Math.floor(Math.random() * 10) + 1;

  const response = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=${count}`,
  );

  return await response.json();
};

const addImages = async () => {
  const newImages = await fetchImages(4);
  images = [...images, ...newImages];
  render();
};

loadMore.onclick = addImages;

clearBtn.onclick = () => {
  images = [];
  render();
};

removeLast.onclick = () => {
  images.pop();
  render();
};

reverseBtn.onclick = () => {
  images.reverse();
  render();
};

window.onload = addImages;
