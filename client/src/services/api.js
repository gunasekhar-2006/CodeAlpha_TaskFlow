import axios from "axios";

const API = axios.create({
  baseURL: " https://taskflow-backend-lr7p.onrender.com",
});

export default API;