import axios from 'axios';
import { ScenariosApi, UsersApi, Configuration } from './generated';

export const apiClient = axios.create({
  baseURL: '',
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const generatedConfig = new Configuration({
  basePath: '/api',
});

export const generatedScenariosApi = new ScenariosApi(
  generatedConfig,
  '/api',
  apiClient,
);

export const generatedUsersApi = new UsersApi(
  generatedConfig,
  '/api',
  apiClient,
);
