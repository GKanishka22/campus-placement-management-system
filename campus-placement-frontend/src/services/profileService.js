import api from './api';

export const profileService = {
  getMyProfile: async () => {
    const { data } = await api.get('/profile/me');
    return data;
  },

  updateMyProfile: async (payload) => {
    const { data } = await api.put('/profile/me', payload);
    return data;
  },

  updateMyPhoto: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/profile/me/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};
