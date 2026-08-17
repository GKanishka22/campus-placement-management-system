import api from './api';

export const dashboardService = {
  getStudentDashboard: async () => {
    const { data } = await api.get('/dashboard/student');
    return data;
  },

  getAdminDashboard: async () => {
    const { data } = await api.get('/dashboard/admin');
    return data;
  },
};
