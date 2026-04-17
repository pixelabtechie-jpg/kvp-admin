import axiosServices from '../utils/axios';
const backendUrl = 'https://kvptex.pixelabtech.com/service';

const dashboardApi = {
    getDashboardStats: async () => {
        const response = await axiosServices.get(`${backendUrl}/api/dashboard`);
        return response.data;
    }
}

export {  dashboardApi };