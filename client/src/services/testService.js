import api from '../utils/api';

const testService = {
  // Generate test for leave request
  generateTest: async (leaveId) => {
    const response = await api.post(`/tests/generate/${leaveId}`);
    return response.data;
  },

  // Get test attempt
  getTestAttempt: async (id) => {
    const response = await api.get(`/tests/${id}`);
    return response.data;
  },

  // Submit answer
  submitAnswer: async (testId, questionIndex, answer) => {
    const response = await api.put(`/tests/${testId}/answer/${questionIndex}`, { answer });
    return response.data;
  },

  // Submit test
  submitTest: async (testId, answers) => {
    const response = await api.post(`/tests/${testId}/submit`, { answers });
    return response.data;
  },

  // Get all test attempts (Admin)
  getAllTestAttempts: async (page = 1, limit = 10) => {
    const response = await api.get(`/tests?page=${page}&limit=${limit}`);
    return response.data;
  },

  // Get test statistics (Admin)
  getTestStats: async () => {
    const response = await api.get('/tests/stats/summary');
    return response.data;
  },
};

export default testService;
