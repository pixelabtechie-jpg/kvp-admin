import axios from 'axios';

const axiosServices = axios.create({
    baseURL: 'https://kvptex.pixelabtech.com/service',
    headers: {
        'Content-Type': 'application/json'
    }
});

axiosServices.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        
        if (token) {
            // Use Bearer token for authorization
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosServices.interceptors.response.use(
    (response) => response,
    (error) => {
        // Only redirect to login if we get a 401 response (not a redirect)
        if (error.response && error.response.status === 401 && !error.response.headers.location) {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default axiosServices;
