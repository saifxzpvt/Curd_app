import axios from "axios";

const api = axios.create({
  baseURL: "http://35.178.111.40:8000",
});

export default api;