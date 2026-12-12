import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
});

export const mainAPI = {
  getAllCharacter(page = 1) {
    return instance.get('/character', { params: { page } });
  },
  getAllEpisodes(page = 1) {
    return instance.get('/episode', { params: { page } });
  },
  getAllLocations(page = 1) {
    return instance.get('/location', { params: { page } });
  },
};