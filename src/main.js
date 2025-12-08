import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');

const input = form.querySelector('input[name="search-text"]');

form.addEventListener('submit', evt => {
  evt.preventDefault();

  const query = input.value.trim();

  if (!query) {
    iziToast.warning({
      title: 'Увага',
      message: 'Будь ласка, введіть пошуковий запит.',
      position: 'topRight',
    });
    return;
  }

  clearGallery();
  showLoader();

  getImagesByQuery(query, { page: 1, per_page: 40 })
    .then(data => {
      if (!data || !Array.isArray(data.hits)) {
        iziToast.error({
          title: 'Помилка',
          message: 'Невірна відповідь від сервера.',
          position: 'topRight',
        });
        return;
      }

      if (data.hits.length === 0) {
        iziToast.info({
          title: 'Нічого не знайдено',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
        return;
      }

      createGallery(data.hits);

      iziToast.success({
        title: 'Готово',
        message: `Знайдено ${data.totalHits} результат(ів). Показано ${data.hits.length}.`,
        position: 'topRight',
        timeout: 2000,
      });
    })
    .catch(err => {
      iziToast.error({
        title: 'Помилка',
        message: 'Не вдалося завантажити зображення. Спробуйте пізніше.',
        position: 'topRight',
      });
    })
    .finally(() => {
      hideLoader();
    });
});
