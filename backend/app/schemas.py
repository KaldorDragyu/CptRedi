from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# --- SCHEMAS DE PRODUTO ---
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    stock: int = 0
    image_url: Optional[str] = None
    category: Optional[str] = None
    is_featured: bool = False
    in_carousel: bool = False
    is_digital_menu: bool = False
    is_active: bool = True

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    created_at: datetime
    class Config: from_attributes = True 

# --- SCHEMAS DE PEDIDO ---
class OrderBase(BaseModel):
    product_id: int
    product_name: str
    price: float
    table_number: int = 0
    status: str = "Pendente"

class OrderCreate(OrderBase):
    pass

class Order(OrderBase):
    id: int
    created_at: datetime
    class Config: from_attributes = True