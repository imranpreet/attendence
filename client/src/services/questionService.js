import api from '../utils/api';

const questionService = {
  // Create question
  createQuestion: async (questionData) => {
    const response = await api.post('/questions', questionData);
    return response.data;
  },

  // Get all questions
  getAllQuestions: async (page = 1, limit = 20, filters = {}) => {
    let url = `/questions?page=${page}&limit=${limit}`;
    if (filters.type) url += `&type=${filters.type}`;
    if (filters.category) url += `&category=${filters.category}`;
    if (filters.difficulty) url += `&difficulty=${filters.difficulty}`;
    if (filters.isActive !== undefined) url += `&isActive=${filters.isActive}`;
    
    const response = await api.get(url);
    return response.data;
  },

  // Get single question
  getQuestion: async (id) => {
    const response = await api.get(`/questions/${id}`);
    return response.data;
  },

  // Update question
  updateQuestion: async (id, questionData) => {
    const response = await api.put(`/questions/${id}`, questionData);
    return response.data;
  },

  // Delete question
  deleteQuestion: async (id) => {
    const response = await api.delete(`/questions/${id}`);
    return response.data;
  },

  // Toggle question active status
  toggleQuestionActive: async (id) => {
    const response = await api.put(`/questions/${id}/toggle-active`);
    return response.data;
  },

  // Get question statistics
  getQuestionStats: async () => {
    const response = await api.get('/questions/stats/summary');
    return response.data;
  },

  // Bulk create questions
  bulkCreateQuestions: async (questions) => {
    const response = await api.post('/questions/bulk', { questions });
    return response.data;
  },
};

export default questionService;
