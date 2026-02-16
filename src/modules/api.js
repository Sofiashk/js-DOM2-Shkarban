export const imagesPerPage = 4;
export async function fetchImages(page = 1) {
  const response = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=${imagesPerPage}`,
  );
  return await response.json();
}
