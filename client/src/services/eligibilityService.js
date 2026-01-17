import api from '../utils/api';

export const checkEligibilityStatus = async () => {
  try {
    const response = await api.get('/eligibility/status');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const startEligibilityTest = async () => {
  try {
    const response = await api.post('/eligibility/start');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const submitEligibilityTest = async (testId, answers) => {
  try {
    const response = await api.post(`/eligibility/${testId}/submit`, { answers });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getEligibilityTestDetails = async (testId) => {
  try {
    const response = await api.get(`/eligibility/${testId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export default {
  checkEligibilityStatus,
  startEligibilityTest,
  submitEligibilityTest,
  getEligibilityTestDetails
};
