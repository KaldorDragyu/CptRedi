from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# --- SCHEMAS DE PRODUTO ---
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    category: Optional[str] = None
    is_featured: bool = False
    in_carousel: bool = False
    is_active: bool = True

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True # Permite ler dados do SQLAlchemy

# --- SCHEMAS de USUÁRIO ---
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_admin: bool

    class Config:
        from_attributes = True

# --- SCHEMA DE TOKEN (Para o Login do Admin) ---
class Token(BaseModel):
    access_token: str
    token_type: str