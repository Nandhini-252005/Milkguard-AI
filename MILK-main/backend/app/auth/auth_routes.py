from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel

from app.db.database import SessionLocal
from app.models.admin_model import Admin
from app.models.user_model import User
from app.auth.auth_utils import verify_password, create_access_token, hash_password

router = APIRouter(prefix="/auth", tags=["Authentication"])


# =========================
# Database Dependency
# =========================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# =========================
# Register Schema (JSON)
# =========================
class RegisterRequest(BaseModel):
    username: str
    password: str


# =========================
# REGISTER
# =========================
@router.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.username == data.username).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Username already exists")

    hashed_password = hash_password(data.password)

    new_user = User(
        username=data.username,
        password=hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User registered successfully"}


# =========================
# LOGIN (Admin + User)
# =========================
@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    # Check Admin
    admin = db.query(Admin).filter(
        Admin.username == form_data.username
    ).first()

    if admin and verify_password(form_data.password, admin.password):
        access_token = create_access_token(data={"sub": admin.username})
        return {
            "access_token": access_token,
            "token_type": "bearer"
        }

    # Check User
    user = db.query(User).filter(
        User.username == form_data.username
    ).first()

    if user and verify_password(form_data.password, user.password):
        access_token = create_access_token(data={"sub": user.username})
        return {
            "access_token": access_token,
            "token_type": "bearer"
        }

    raise HTTPException(status_code=400, detail="Invalid username or password")
