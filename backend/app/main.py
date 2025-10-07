from fastapi import FastAPI, Depends
from app.dbConnect import engine,Base,get_db
from sqlalchemy.orm import Session
from app.schemas import ExpenseCreate, BudgetCreate
from app.crud import create_expense, create_budget, generate_monthly_report
from fastapi.middleware.cors import CORSMiddleware
from app.models import Budget

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API", description="Track expenses, budgets, and alerts.")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],

)


@app.post("/expenses/")
def add_expense(data: ExpenseCreate, db: Session = Depends(get_db)):
    return create_expense(db, data.category, data.amount, data.description)

@app.post("/budgets/")
def add_budget(data: BudgetCreate, db: Session = Depends(get_db)):
    return create_budget(db, data.category, data.month, data.year, data.amount)

@app.get("/reports/{month}/{year}")
def get_report(month: int, year: int, db: Session = Depends(get_db)):
    return generate_monthly_report(db, month, year)

@app.get("/budgets/")
def list_budgets(db: Session = Depends(get_db)):
    budgets = db.query(Budget).all()
    return [{"id": b.id, "category": b.category, "month": b.month, "year": b.year, "amount": b.amount} for b in budgets]
