from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.init_db import init_db
from app.api.routes import router as api_router
from app.api.agent_routes import router as agent_router
from app.auth.auth_routes import router as auth_router

# ===============================
# Create FastAPI App
# ===============================
app = FastAPI(title="AI Smart Milk Monitoring System")

# ===============================
# CORS Middleware (VERY IMPORTANT)
# ===============================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend (localhost:5500)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# Initialize Database
# ===============================
init_db()

# ===============================
# Root Endpoint
# ===============================
@app.get("/")
def root():
    return {"message": "Milk Quality API Running"}

# ===============================
# Include Routers
# ===============================
app.include_router(api_router)
app.include_router(auth_router)
app.include_router(agent_router)
