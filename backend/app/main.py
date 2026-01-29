import os
from fastapi import File, UploadFile, Form
from fastapi.staticfiles import StaticFiles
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

app.mount("/static", StaticFiles(directory="static"), name="static")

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

@app.get("/products/all-active", response_model=List[schemas.Product])
def list_active_products(db: Session = Depends(get_db)):
    return db.query(models.Product).filter(models.Product.is_active == True).all()

# Rota para o Cardápio Digital (Apenas o marcado como is_digital_menu)
@app.get("/products/digital-menu", response_model=List[schemas.Product])
def list_digital_menu(db: Session = Depends(get_db)):
    return db.query(models.Product).filter(models.Product.is_digital_menu == True).all()

@app.post("/orders/", response_model=schemas.Order)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    db_order = models.Order(**order.model_dump())
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@app.get("/orders/", response_model=List[schemas.Order])
def list_orders(db: Session = Depends(get_db)):
    return db.query(models.Order).filter(models.Order.status == "Pendente").all()

@app.get("/orders/history", response_model=List[schemas.Order])
def list_order_history(db: Session = Depends(get_db)):
    """Retorna apenas os pedidos que já foram finalizados/entregues."""
    return db.query(models.Order).filter(models.Order.status == "Entregue").all()

@app.put("/orders/{order_id}/deliver")
def deliver_order(order_id: int, db: Session = Depends(get_db)):
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if db_order:
        db_order.status = "Entregue"
        db.commit()
    return {"status": "Pedido entregue"}


@app.get("/products/{product_id}", response_model=schemas.Product)
def get_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Chocolate não encontrado")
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

# --- Rota para upload de imagens

@app.post("/upload/")
async def upload_image(file: UploadFile = File(...)):
    file_path = f"static/uploads/{file.filename}"
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())
    return {"url": f"http://localhost:8001/{file_path}"}

