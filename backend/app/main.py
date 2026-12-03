from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from datetime import datetime
from .database import Base, engine, get_db
from .models import User, Transaction, Task, Alarm

Base.metadata.create_all(bind=engine)
app = FastAPI(title="Nishanth AI API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class ProfileUpdate(BaseModel):
    name: str
    email: str | None = None
    preferred_language: str = "English"

class TransactionInput(BaseModel):
    transaction_type: str
    amount: float
    category: str
    description: str
    payment_method: str = "Cash"

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/profile")
def profile(db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user:
        user = User(name="Nishanth")
        db.add(user)
        db.commit()
        db.refresh(user)
    return {"id": user.id, "name": user.name, "email": user.email, "preferred_language": user.preferred_language}

@app.patch("/api/profile")
def update_profile(payload: ProfileUpdate, db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user:
        raise HTTPException(404, "User not found")
    user.name, user.email, user.preferred_language = payload.name, payload.email, payload.preferred_language
    db.commit()
    return {"id": user.id, "name": user.name, "email": user.email, "preferred_language": user.preferred_language}

@app.get("/api/transactions")
def transactions(db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user:
        return []
    return [
        {"id": row.id, "transaction_type": row.transaction_type, "amount": row.amount_paise / 100,
         "category": row.category, "description": row.description, "payment_method": row.payment_method,
         "transaction_date": row.transaction_date.isoformat()}
        for row in db.query(Transaction).filter(Transaction.user_id == user.id).order_by(Transaction.id.desc()).all()
    ]

@app.post("/api/transactions")
def create_transaction(payload: TransactionInput, db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user:
        user = User(name="Nishanth")
        db.add(user)
        db.commit()
        db.refresh(user)
    if payload.transaction_type not in {"income", "expense"}:
        raise HTTPException(422, "transaction_type must be income or expense")
    row = Transaction(user_id=user.id, transaction_type=payload.transaction_type,
                      amount_paise=int(round(payload.amount * 100)), category=payload.category,
                      description=payload.description, payment_method=payload.payment_method)
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"id": row.id, "amount": row.amount_paise / 100}
