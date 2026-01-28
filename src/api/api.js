import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:1423",
});

export default api;
