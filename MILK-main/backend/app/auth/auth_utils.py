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

# Use bcrypt safely
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# ============================================
# 🔐 Password Functions (Fixed Version)
# ============================================

def hash_password(password: str) -> str:
    """
    Hash password safely.
    bcrypt only supports max 72 bytes.
    So we first SHA256 hash it, then bcrypt hash.
    """
    # Convert to SHA256 first (prevents 72-byte error)
    sha256_hash = hashlib.sha256(password.encode("utf-8")).hexdigest()
    return pwd_context.hash(sha256_hash)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify password safely.
    """
    sha256_hash = hashlib.sha256(plain_password.encode("utf-8")).hexdigest()
    return pwd_context.verify(sha256_hash, hashed_password)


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
