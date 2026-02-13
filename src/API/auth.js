import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5050/api/users",
});

// Register user
export const registerUser = (data) => API.post("/add", data);

// Login user
export const loginUser = (data) => API.post("/login", data);
