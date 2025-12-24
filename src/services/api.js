// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://expence.sparktechas.com/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
