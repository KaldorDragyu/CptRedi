from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from passlib.context import CryptContext

from . import models, schemas
from .database import engine, get_db

# 1. Inicializa o Banco e o App
models.Base.metadata.create_all(bind=engine)
app = FastAPI(title="CptRedi - API Capitão Redighieri")

# 2. Configurações de Segurança e CORS
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Rota de Autenticação (Login)
@app.post("/token")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not pwd_context.verify(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="E-mail ou senha incorretos")
    
    return {"access_token": user.email, "token_type": "bearer", "is_admin": user.is_admin}

# 4. Outras Rotas
@app.get("/")
def home():
    return {"status": "Online", "projeto": "CptRedi"}

@app.get("/products/featured", response_model=List[schemas.Product])
def list_featured(db: Session = Depends(get_db)):
    return db.query(models.Product).filter(models.Product.is_featured == True).all()

@app.get("/products/carousel", response_model=List[schemas.Product])
def list_carousel(db: Session = Depends(get_db)):
    return db.query(models.Product).filter(models.Product.in_carousel == True).all()

@app.get("/products/", response_model=List[schemas.Product])
def list_all_products(db: Session = Depends(get_db)):
    """Retorna todos os produtos para a lista de gerenciamento do Admin."""
    return db.query(models.Product).all()

@app.post("/products/", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    db_product = models.Product(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@app.put("/products/{product_id}", response_model=schemas.Product)
def update_product(product_id: int, product_update: schemas.ProductCreate, db: Session = Depends(get_db)):
    db_product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Chocolate não encontrado")
    
    # Atualiza os campos dinamicamente
    for var, value in product_update.model_dump().items():
        setattr(db_product, var, value)
    
    db.commit()
    db.refresh(db_product)
    return db_product

# --- ROTA PARA EXCLUIR PRODUTO ---
@app.delete("/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Chocolate não encontrado")
    
    db.delete(db_product)
    db.commit()
    return {"message": "Produto excluído com sucesso"}