import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';
import 'loaders.css/loaders.min.css';

const galleryEl = document.getElementById('gallery');
const loaderWrap = document.querySelector('.loader');

const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

export function createGallery(images = []) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `
        <li class="photo-card">
          <a class="gallery__link" href="${largeImageURL}">
            <img src="${webformatURL}" alt="${tags}" loading="lazy" />
          </a>


        <ul class="stats-list">
      <li><p class="stats-title">Likes</p><p class="stats-value">${likes}</p></li>
      <li><p class="stats-title">Views</p><p class="stats-value">${views}</p></li>
      <li><p class="stats-title">Comments</p><p class="stats-value">${comments}</p></li>
      <li><p class="stats-title">Downloads</p><p class="stats-value">${downloads}</p></li>
    </ul>
      `;
      }
    )
    .join('');

  galleryEl.insertAdjacentHTML('beforeend', markup);

  lightbox.refresh();
}

export function clearGallery() {
  galleryEl.innerHTML = '';
}

export function showLoader() {
  loaderWrap.classList.add('is-visible');
}

export function hideLoader() {
  loaderWrap.classList.remove('is-visible');
}
