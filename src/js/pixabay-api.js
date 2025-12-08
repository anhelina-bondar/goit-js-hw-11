import axios from 'axios';

const API_KEY = '53613119-f2730f8cf542fb1098fca49a3';
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query, { page = 1, per_page = 40 } = {}) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
    page,
    per_page,
  };

  return axios
    .get(BASE_URL, { params })
    .then(response => response.data)
    .catch(error => {
      throw error;
    });
}
