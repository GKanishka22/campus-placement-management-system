import api from './api';

export const companyService = {
  getCompanies: async ({ search, minPackage, maxCgpaRequired, page = 0, size = 9, sortBy = 'name', sortDirection = 'asc' } = {}) => {
    const { data } = await api.get('/companies', {
      params: { search, minPackage, maxCgpaRequired, page, size, sortBy, sortDirection },
    });
    return data;
  },

  getCompanyById: async (id) => {
    const { data } = await api.get(`/companies/${id}`);
    return data;
  },

  createCompany: async (payload) => {
    const { data } = await api.post('/companies', payload);
    return data;
  },

  updateCompany: async (id, payload) => {
    const { data } = await api.put(`/companies/${id}`, payload);
    return data;
  },

  deleteCompany: async (id) => {
    await api.delete(`/companies/${id}`);
  },
};
