// Unified API Service
class APIService {
  
  static async request(endpoint, method = "GET", body = null, includeAuth = true) {
    const options = {
      method,
      headers: getHeaders(includeAuth)
    };
    
    if (body) {
      options.body = JSON.stringify(body);
    }
    
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, options);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || `HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }
  
  // Auth Endpoints
  static async register(username, password) {
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        mode: "cors"
      });
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({detail: "Registration failed"}));
        throw new Error(error.detail || `Registration failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error("Register Error:", error);
      if (error.message.includes("Failed to fetch")) {
        throw new Error("Cannot connect to server. Make sure backend is running on http://127.0.0.1:8000");
      }
      throw error;
    }
  }
  
  static async login(username, password) {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);
    
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
        mode: "cors"
      });
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({detail: "Invalid credentials"}));
        throw new Error(error.detail || `Login failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error("Login Error:", error);
      if (error.message.includes("Failed to fetch")) {
        throw new Error("Cannot connect to server. Make sure backend is running on http://127.0.0.1:8000");
      }
      throw error;
    }
  }
  
  // Milk Analysis Endpoints
  static async analyzeMilk(vendorId, ph, temperature, weight) {
    return this.request("/analyze", "POST", {
      vendor_id: vendorId,
      ph,
      temperature,
      weight
    }, false);
  }
  
  static async getAllRecords() {
    return this.request("/records");
  }
  
  static async getVendorRecords(vendorId) {
    return this.request(`/records/${vendorId}`);
  }
  
  // AI Agent Endpoints
  static async askAgent(question) {
    return this.request("/agent/ask", "POST", { question });
  }
  
  // Add vendor (if endpoint exists)
  static async getVendors() {
    try {
      return await this.request("/vendors");
    } catch (e) {
      console.log("Vendors endpoint not available, returning mock data");
      return [];
    }
  }
}
