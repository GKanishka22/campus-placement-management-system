import api from './api';

export const applicationService = {
  getMyApplications: async () => {
    const { data } = await api.get('/applications');
    return data;
  },

  createApplication: async (payload) => {
    const { data } = await api.post('/applications', payload);
    return data;
  },

  updateApplication: async (id, payload) => {
    const { data } = await api.put(`/applications/${id}`, payload);
    return data;
  },

  updateStatus: async (id, status) => {
    const { data } = await api.patch(`/applications/${id}/status`, { status });
    return data;
  },

  deleteApplication: async (id) => {
    await api.delete(`/applications/${id}`);
  },

  getSummary: async () => {
    const { data } = await api.get('/applications/summary');
    return data;
  },
};
