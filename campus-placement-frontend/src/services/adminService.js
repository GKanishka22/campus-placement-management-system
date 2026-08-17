import api from './api';

export const adminService = {
  getStudents: async ({ search, page = 0, size = 10 } = {}) => {
    const { data } = await api.get('/admin/students', { params: { search, page, size } });
    return data;
  },

  deleteStudent: async (id) => {
    await api.delete(`/admin/students/${id}`);
  },

  getCompanies: async ({ search, page = 0, size = 50 } = {}) => {
    const { data } = await api.get('/admin/companies', { params: { search, page, size } });
    return data;
  },
};
