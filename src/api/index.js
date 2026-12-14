import axiosServices from '../utils/axios';
const backendUrl = 'http://localhost:8081/service';

const dashboardApi = {
    getDashboardStats: async () => {
        const response = await axiosServices.get(`${backendUrl}/api/dashboard`);
        return response.data;
    }
}

export {  dashboardApi };