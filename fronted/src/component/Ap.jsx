import axios from "axios";

const API = axios.create({
  // 1️⃣ Replace with your actual backend URL
  baseURL: "http://localhost:3000/api",
  
  // 2️⃣ Required if you use sessions or HTTP-only cookies
  withCredentials: true, 
});

// 3️⃣ Interceptor: Automatically attach Token to every request
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  
  // If you store your token inside the user object in localStorage
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;