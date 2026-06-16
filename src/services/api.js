import axios from "axios";

const api = axios.create({
 baseURL: "https://travel-api-ui8a.onrender.com"
});

export default api;