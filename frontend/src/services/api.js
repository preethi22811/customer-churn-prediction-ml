import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Predict Churn
export const predictChurn = async (customerData) => {
    try {
        const response = await axios.post(`${API_URL}/predict`, customerData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

// Get Dashboard Stats
export const getStats = async () => {
    try {
        const response = await axios.get(`${API_URL}/stats`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};
