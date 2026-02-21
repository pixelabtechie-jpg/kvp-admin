import axios from "axios";

export const API_ENDPOINT = import.meta.env.VITE_APP_API_URL;

const axiosServices = axios.create({
  baseURL: `${API_ENDPOINT}`,
});

axiosServices.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosServices;
