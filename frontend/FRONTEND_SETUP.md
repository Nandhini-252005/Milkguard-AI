# MilkGuard AI - Frontend Implementation Guide

## 🎯 Project Overview

MilkGuard AI is a **Smart Dairy Monitoring System** that connects a React-free frontend with a FastAPI backend. The system analyzes milk quality in real-time and provides AI-powered insights.

---

## 📁 **Frontend File Structure**

### **HTML Pages**

| File | Purpose | Auth Required |
|------|---------|---|
| **index.html** | Home page with features, stats, and module overview | No |
| **login.html** | User authentication | No |
| **signup.html** | User registration | No |
| **milk-analysis.html** | Analyze milk samples (pH, temp, weight) | Yes |
| **dashboard.html** | Analytics dashboard with charts & insights | Yes |
| **vendors.html** | Vendor management & performance tracking | Yes |
| **chat.html** | AI chatbot for dairy analytics questions | Yes |
| **vendor-details.html** | Individual vendor detailed view | Yes |
| **daily-trends.html** | Time-series trends & predictions | Yes |
| **prediction.html** | Spoilage prediction module | Yes |

### **CSS Files**

| File | Purpose |
|------|---------|
| **css/common.css** | Global styles, variables, components |
| **css/theme.css** | Theme definitions (now integrated in common.css) |
| **css/dashboard.css** | Dashboard-specific styles |
| **css/style.css** | Additional utility styles |

### **JavaScript Files**

| File | Purpose |
|------|---------|
| **js/config.js** | API configuration, token management, auth helpers |
| **js/api-service.js** | Centralized API service with all endpoints |
| **js/auth-pages.js** | Authentication page handlers (login/signup) |
| **js/analysis.js** | Milk analysis page logic |
| **js/dashboard.js** | Dashboard rendering & data visualization |
| **js/chatbot.js** | Chat interface logic |
| **js/vendor.js** | Vendor list rendering |
| **js/vendor-detail.js** | Individual vendor details |
| **js/trends.js** | Trends/prediction logic |
| **js/layout.js** | Common layout utilities |

---

## 🔌 **API Integration**

### **Backend URL**
```javascript
API_BASE = "http://127.0.0.1:8000"
```

### **Available Endpoints**

#### **Authentication**
```
POST /auth/login        - Login user (returns JWT token)
POST /auth/register     - Register new user
```

#### **Milk Analysis**
```
POST /analyze           - Analyze milk sample
GET  /records           - Get all analysis records
GET  /records/{vendor_id} - Get vendor-specific records
```

#### **AI Analytics**
```
POST /agent/ask         - Ask AI questions about dairy data
```

### **Authentication Flow**

1. User submits username/password on login.html
2. Backend returns JWT token
3. Token stored in localStorage
4. All protected routes check token before loading
5. Token sent in Authorization header for API calls

---

## 📊 **Key Features Implemented**

### **1. Home Page (index.html)**
- ✅ Feature showcase with 6 key capabilities
- ✅ Live statistics (loaded from backend)
- ✅ Module cards linking to all pages
- ✅ Responsive design
- ✅ Navigation based on auth status

### **2. Authentication (login.html, signup.html)**
- ✅ Form validation
- ✅ Error handling
- ✅ Password confirmation on signup
- ✅ Beautiful UI with gradient buttons
- ✅ Auto-redirect after successful login

### **3. Milk Analysis (milk-analysis.html)**
- ✅ Form with 4 inputs: Vendor ID, pH, Temperature, Weight
- ✅ Real-time quality score calculation
- ✅ Status badges (Accept/Warning/Reject)
- ✅ Pricing calculation display
- ✅ AI-powered insights based on results
- ✅ Side-by-side form & results layout

### **4. Dashboard (dashboard.html)**
- ✅ 4 summary stat cards (Records, Quality, Accepted, Revenue)
- ✅ 4 interactive Chart.js visualizations:
  - Quality Distribution (Bar chart)
  - Status Breakdown (Doughnut chart)
  - Temperature Trends (Line chart)
  - pH Levels (Line chart)
- ✅ Recent records table (last 10)
- ✅ Real-time data from backend

### **5. Vendor Management (vendors.html)**
- ✅ Card-based vendor view
- ✅ Vendor statistics (samples, accepted, revenue, weight)
- ✅ Quality indicator with progress bar
- ✅ Click to view details
- ✅ Groups records by vendor automatically

### **6. AI Chat (chat.html)**
- ✅ Message-based interface
- ✅ User & bot messages with different styles
- ✅ Typing indicator animation
- ✅ Auto-scroll to latest message
- ✅ Working integration with Groq AI backend
- ✅ Welcome message

---

## 🚀 **How to Use**

### **1. Start Backend**
```bash
cd backend
python -m uvicorn app.main:app --reload
# Backend runs on http://127.0.0.1:8000
```

### **2. Start Frontend**
```bash
cd frontend
python -m http.server 5500 --bind 127.0.0.1
# Frontend runs on http://127.0.0.1:5500
```

### **3. Access the Application**
- Open browser: `http://127.0.0.1:5500`
- Click "Login" to authenticate
- Or "Sign Up" to create new account
- Login: any email/password combination (backend allows it)

### **4. Workflow**
1. **Home (index.html)** → Overview of system
2. **Milk Analysis (milk-analysis.html)** → Enter sample data
3. **Dashboard (dashboard.html)** → View analytics
4. **Vendors (vendors.html)** → Track vendor performance
5. **Chat (chat.html)** → Ask AI questions

---

## 🔐 **Authentication System**

### **Token Storage**
```javascript
// Login
const { access_token } = await login(email, password);
localStorage.setItem("token", access_token);

// Use in API calls
headers["Authorization"] = `Bearer ${token}`;
```

### **Protected Routes**
- All pages except index.html, login.html, signup.html require authentication
- If token missing, auto-redirect to login.html
- Token verified via `checkAuth()` on page load

---

## 🎨 **Design System**

### **Color Scheme**
```css
--primary: #00e5ff (Cyan)
--secondary: #7c3aed (Purple)
--success: #10b981 (Green)
--warning: #f59e0b (Amber)
--danger: #ef4444 (Red)
--bg-dark: #050c1a
--text: #e5e7eb
--muted: #94a3b8
```

### **Component Library**
- `.btn` - Primary button
- `.btn-secondary` - Secondary button
- `.card` - Generic card container
- `.alert` - Alert messages
- `.badge` - Status badges
- `.stat-box` - Statistics display
- `.form-group` - Form inputs
- `.grid` - CSS grid layout

---

## 📱 **Responsive Design**

- ✅ Mobile-first approach
- ✅ Breakpoint: 768px for tablets/mobile
- ✅ Breakpoint: 1024px for medium desktops
- ✅ Flexible grids that adapt
- ✅ Readable fonts at all sizes

---

## 🐛 **Error Handling**

### **API Errors**
```javascript
try {
  const data = await APIService.analyzeMilk(...);
} catch (error) {
  document.getElementById("errorMessage").textContent = error.message;
  document.getElementById("errorMessage").style.display = "block";
}
```

### **Authentication Errors**
- Invalid credentials → Show error message
- Token expired → Auto-redirect to login
- Missing token → Auto-redirect to login

### **Network Errors**
- Caught and displayed in UI
- User can retry actions
- Backend unavailable message shown

---

## 🔄 **Data Flow**

```
User Input
    ↓
HTML Form (e.g., milk-analysis.html)
    ↓
JavaScript Handler (form submit)
    ↓
APIService class (api-service.js)
    ↓
Fetch API with Authorization header
    ↓
FastAPI Backend (http://127.0.0.1:8000)
    ↓
JSON Response
    ↓
DOM Update / Chart Rendering
```

---

## 📦 **Dependencies**

### **Frontend**
- **No npm/package manager required!**
- Uses CDN for Chart.js: `https://cdn.jsdelivr.net/npm/chart.js`
- Pure HTML, CSS, JavaScript
- Vanilla Fetch API for HTTP requests

### **Backend (Python)**
- FastAPI
- SQLAlchemy
- Groq API (for AI)
- SQLite/PostgreSQL

---

## ✨ **Key JavaScript Functions**

### **Authentication**
```javascript
isLoggedIn()           // Check if user logged in
getToken()             // Get JWT from localStorage
setToken(token)        // Save JWT to localStorage
logout()               // Clear token & redirect
checkAuth()            // Redirect if not authenticated
```

### **API Calls**
```javascript
APIService.login(email, password)
APIService.register(email, password)
APIService.analyzeMilk(vendorId, ph, temp, weight)
APIService.getAllRecords()
APIService.getVendorRecords(vendorId)
APIService.askAgent(question)
```

### **UI Updates**
```javascript
document.getElementById("elementId").textContent = "value"
document.getElementById("elementId").style.display = "block"
document.getElementById("elementId").classList.add("active")
```

---

## 🎯 **Testing Checklist**

- [ ] Frontend server starts on port 5500
- [ ] Backend server starts on port 8000
- [ ] Can navigate to http://127.0.0.1:5500
- [ ] Sign up creates new user
- [ ] Login with credentials redirects to milk-analysis
- [ ] Milk analysis form submits and shows results
- [ ] Dashboard loads and displays charts
- [ ] Vendors page shows vendor cards
- [ ] Chat sends message and receives response
- [ ] Logout clears token and redirects

---

## 📝 **File Updates Made**

1. ✅ **config.js** - Updated with proper API base and token management
2. ✅ **api-service.js** - Created unified API service class
3. ✅ **common.css** - Created comprehensive global stylesheet
4. ✅ **index.html** - Complete home page with features and statistics
5. ✅ **login.html** - Beautiful login form with error handling
6. ✅ **signup.html** - Registration form with validation
7. ✅ **milk-analysis.html** - Form + results display with insights
8. ✅ **dashboard.html** - 4 charts + statistics + records table
9. ✅ **vendors.html** - Card-based vendor management
10. ✅ **chat.html** - AI chatbot interface with typing indicator

---

## 🚀 **Next Steps (Optional Enhancements)**

- [ ] Add daily-trends.html with time-range filters
- [ ] Add prediction.html with ML models
- [ ] Add vendor-details.html page
- [ ] Add export to PDF/Excel functionality
- [ ] Add dark/light theme toggle
- [ ] Add notification system
- [ ] Add real-time WebSocket updates
- [ ] Add user profile page

---

## 📞 **Support**

If pages don't load:
1. Check backend is running: `http://127.0.0.1:8000`
2. Check frontend is running: `http://127.0.0.1:5500`
3. Check browser console for errors (F12)
4. Clear browser cache and reload
5. Check CORS is enabled in backend

---

**Created:** February 20, 2026  
**Version:** 1.0 - Complete Frontend Implementation
