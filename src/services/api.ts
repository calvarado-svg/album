import axios from 'axios';
import type { Photo, PhotosResponse, PhotoResponse } from '../types/Photo';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const photoService = {
  async getAllPhotos(): Promise<Photo[]> {
    const response = await api.get<PhotosResponse>('/photos');
    return response.data.data;
  },

  async getPhotoById(id: string): Promise<Photo> {
    const response = await api.get<PhotoResponse>(`/photos/${id}`);
    return response.data.data;
  },

  async createPhoto(formData: FormData): Promise<Photo> {
    const response = await api.post<PhotoResponse>('/photos', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  async updatePhoto(id: string, data: Partial<Photo>): Promise<Photo> {
    const response = await api.put<PhotoResponse>(`/photos/${id}`, data);
    return response.data.data;
  },

  async deletePhoto(id: string): Promise<void> {
    await api.delete(`/photos/${id}`);
  },
};
