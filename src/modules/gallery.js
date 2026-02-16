const gallery = document.getElementById("gallery");

export function displayImages(images) {
  images.forEach((image) => {
    const imgElement = document.createElement("img");
    imgElement.src = image.download_url;
    gallery.appendChild(imgElement);
  });
}

export function clearGallery() {
  gallery.innerHTML = "";
}

export function removeLastImage() {
  const images = gallery.getElementsByTagName("img");
  if (images.length > 0) {
    gallery.removeChild(images[images.length - 1]);
  }
}

export function reverseGallery() {
  const images = Array.from(gallery.getElementsByTagName("img"));
  gallery.innerHTML = "";
  images.reverse().forEach((img) => gallery.appendChild(img));
}
