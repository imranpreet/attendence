import api from '../utils/api';

const leaveService = {
  // Create leave request
  createLeaveRequest: async (leaveData) => {
    const response = await api.post('/leaves', leaveData);
    return response.data;
  },

  // Get my leave requests
  getMyLeaveRequests: async (page = 1, limit = 10) => {
    const response = await api.get(`/leaves/my-leaves?page=${page}&limit=${limit}`);
    return response.data;
  },

  // Get all leave requests (Admin)
  getAllLeaves: async (query = '') => {
    const response = await api.get(`/leaves${query}`);
    return response.data;
  },

  getAllLeaveRequests: async (page = 1, limit = 10, status = '') => {
    const url = status
      ? `/leaves?page=${page}&limit=${limit}&status=${status}`
      : `/leaves?page=${page}&limit=${limit}`;
    const response = await api.get(url);
    return response.data;
  },

  // Get single leave request
  getLeaveRequest: async (id) => {
    const response = await api.get(`/leaves/${id}`);
    return response.data;
  },

  // Update leave status (Admin)
  updateLeaveStatus: async (id, statusData) => {
    const response = await api.put(`/leaves/${id}/status`, statusData);
    return response.data;
  },

  // Delete leave request
  deleteLeaveRequest: async (id) => {
    const response = await api.delete(`/leaves/${id}`);
    return response.data;
  },

  // Get leave statistics
  getLeaveStats: async () => {
    const response = await api.get('/leaves/stats/summary');
    return response.data;
  },
};

export default leaveService;
