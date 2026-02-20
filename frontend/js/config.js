// API Configuration
const API_BASE = "http://127.0.0.1:8000";

// Token Management
function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

function isLoggedIn() {
  return !!getToken();
}

// Helper for API headers
function getHeaders(includeAuth = true) {
  const headers = {
    "Content-Type": "application/json"
  };
  
  if (includeAuth && getToken()) {
    headers["Authorization"] = `Bearer ${getToken()}`;
  }
  
  return headers;
}

// Logout function
function logout() {
  removeToken();
  localStorage.removeItem("vendor_id");
  localStorage.removeItem("analysis_result");
  window.location.href = "index.html";
}

// Check authentication on page load
function checkAuth() {
  const publicPages = ["index.html", "login.html", "signup.html"];
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  
  if (!isLoggedIn() && !publicPages.includes(currentPage)) {
    window.location.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", checkAuth);
