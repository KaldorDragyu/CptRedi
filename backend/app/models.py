from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey
from sqlalchemy.sql import func
from .database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(String)
    price = Column(Float, nullable=False)
    image_url = Column(String)
    category = Column(String) # Barra, Trufa, Drageados, etc.
    
    # Flags de Gestão Admin
    is_featured = Column(Boolean, default=False)  # Aba de Destaques
    in_carousel = Column(Boolean, default=False)  # Carrossel de Novidades
    is_active = Column(Boolean, default=True)      # Controle de estoque/visibilidade
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_admin = Column(Boolean, default=False) # Para acessar a página de admin