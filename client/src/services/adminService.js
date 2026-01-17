import api from '../utils/api';

const adminService = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  // Get all users
  getAllUsers: async (page = 1, limit = 10, role = '') => {
    const url = role
      ? `/admin/users?page=${page}&limit=${limit}&role=${role}`
      : `/admin/users?page=${page}&limit=${limit}`;
    const response = await api.get(url);
    return response.data;
  },

  // Update user
  updateUser: async (id, userData) => {
    const response = await api.put(`/admin/users/${id}`, userData);
    return response.data;
  },

  // Update user status (activate/deactivate)
  updateUserStatus: async (id, statusData) => {
    const response = await api.put(`/admin/users/${id}`, statusData);
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Toggle user active status
  toggleUserActive: async (id) => {
    const response = await api.put(`/admin/users/${id}/toggle-active`);
    return response.data;
  },
};

export default adminService;
