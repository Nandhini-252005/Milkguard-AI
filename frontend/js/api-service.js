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
    return this.request("/auth/register", "POST", { username, password }, false);
  }
  
  static async login(username, password) {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);
    
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error("Invalid credentials");
    }
    
    return await response.json();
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
