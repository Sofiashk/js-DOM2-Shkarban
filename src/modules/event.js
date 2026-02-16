import { fetchImages } from "./api.js";
import {
  displayImages,
  clearGallery,
  removeLastImage,
  reverseGallery,
} from "./gallery.js";

let currentPage = 1;

export function initializeEventListeners() {
  document.getElementById("loadMore").addEventListener("click", async () => {
    currentPage++;
    const images = await fetchImages(currentPage);
    displayImages(images);
  });

  document.getElementById("clearGallery").addEventListener("click", () => {
    clearGallery();
    currentPage = 1;
  });

  document
    .getElementById("removeLast")
    .addEventListener("click", removeLastImage);
  document
    .getElementById("reverseGallery")
    .addEventListener("click", reverseGallery);
}
