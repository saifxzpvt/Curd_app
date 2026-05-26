import axios from "axios";

const api = axios.create({
  baseURL: "https://35.178.111.40:8000",
});

export default api;