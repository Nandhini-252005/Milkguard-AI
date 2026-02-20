from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
import hashlib

# ============================================
# 🔐 JWT Configuration
# ============================================

SECRET_KEY = "supersecretkey123"   # ⚠ Change in production
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# Simple password context without bcrypt issues
pwd_context = CryptContext(
    schemes=["pbkdf2_sha256"],
    deprecated="auto"
)

# ============================================
# 🔐 Password Functions (Fixed Version)
# ============================================

def hash_password(password: str) -> str:
    """
    Hash password safely using PBKDF2.
    """
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify password safely.
    """
    return pwd_context.verify(plain_password, hashed_password)


# ============================================
# 🔐 JWT Token Creation
# ============================================

def create_access_token(data: dict) -> str:
    """
    Create JWT token with expiration.
    """
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
