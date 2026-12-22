import axios from "axios";

const SERVER_HOST = "server.quickhire.ademolamadesanya.com/api/v1";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || `https://${SERVER_HOST}`,
    withCredentials: true,
});

export default axiosInstance;
