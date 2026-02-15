// export const setAuthData = (token, user) => {
//   localStorage.setItem("token", token);
//   localStorage.setItem("user", JSON.stringify(user));
// };

// // Get token from localStorage
// export const getToken = () => {
//   return localStorage.getItem("token");
// };

// // Get user object from localStorage
// export const getUser = () => {
//   const user = localStorage.getItem("user");
//   return user ? JSON.parse(user) : null;
// };

// // Check if user is logged in
// export const isAuthenticated = () => {
//   return !!getToken();
// };

// // Get user role (admin / faculty / student)
// export const getUserRole = () => {
//   const user = getUser();
//   return user?.role || null;
// };

// // Logout user
// export const logout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
// };
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api/core";

// Login user
// export const login = async (username, password) => {
//   const response = await axios.post(
//     `${BASE_URL}/login/`,
//     { username, password },
//     {
//       headers: { "Content-Type": "application/json" },
//     }
//   );
//   return response.data;
// };
export const login = async (username, password) => {
  console.log("login() called with:", username, password);

  const response = await axios.post(
    "http://127.0.0.1:8000/api/core/login/",
    JSON.stringify({ username, password }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

// Store auth data
export const setAuthData = (access, refresh, user) => {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
  localStorage.setItem("user", JSON.stringify(user));
};

// Get token
export const getToken = () => {
  return localStorage.getItem("access_token");
};

// Get user
export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Check auth
export const isAuthenticated = () => {
  return !!getToken();
};

// Get role
export const getUserRole = () => {
  const user = getUser();
  return user?.role || null;
};

// Logout
export const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
};