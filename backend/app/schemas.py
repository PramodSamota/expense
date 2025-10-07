from pydantic import BaseModel

class ExpenseCreate(BaseModel):
    category: str
    amount: float
    description: str = ""

class BudgetCreate(BaseModel):
    category: str
    month: int
    year: int
    amount: float

class ExpenseResponse(BaseModel):
    message: str
    alert: str
    category: str
    spent_this_month: float

