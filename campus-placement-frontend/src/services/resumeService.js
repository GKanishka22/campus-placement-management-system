import api from './api';

export const resumeService = {
  getMyResumes: async () => {
    const { data } = await api.get('/resumes');
    return data;
  },

  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/resumes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  downloadResume: async (id, fileName) => {
    const response = await api.get(`/resumes/${id}/download`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || `resume_v${id}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },

  deleteResume: async (id) => {
    await api.delete(`/resumes/${id}`);
  },

  analyzeResume: async (id) => {
    const { data } = await api.post(`/resumes/${id}/analyze`);
    return data;
  },

  getAnalysis: async (id) => {
    const { data } = await api.get(`/resumes/${id}/analysis`);
    return data;
  },
};
