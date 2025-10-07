from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime
from app.models import Expense, Budget

# ---------------- Add Expense ----------------
def create_expense(db: Session, category: str, amount: float, description: str = ""):
    today = datetime.now().date()
    new_expense = Expense(category=category, amount=amount, description=description, date=today)
    db.add(new_expense)
    db.commit()

    # Fetch total spent this month for that category
    month, year = today.month, today.year
    total_spent = (
        db.query(func.sum(Expense.amount))
        .filter(func.strftime("%m", Expense.date) == f"{month:02d}")
        .filter(func.strftime("%Y", Expense.date) == str(year))
        .filter(Expense.category == category)
        .scalar() or 0
    )

    # Get existing budget for that category
    budget = (
        db.query(Budget)
        .filter(Budget.category == category)
        .filter(Budget.month == month)
        .filter(Budget.year == year)
        .first()
    )

    # Generate alert message
    if budget:
        remaining = budget.amount - total_spent
        percent_left = (remaining / budget.amount) * 100
        if remaining < 0:
            alert = f"🚨 You have exceeded your {category} budget by ₹{abs(remaining):.2f}!"
        elif percent_left <= 10:
            alert = f"⚠️ Only {percent_left:.1f}% of your {category} budget remains."
        else:
            alert = f"✅ ₹{remaining:.2f} remaining in your {category} budget."
    else:
        alert = f"ℹ️ No budget set for {category} this month."

    return {
        "message": "Expense added successfully.",
        "alert": alert,
        "category": category,
        "spent_this_month": total_spent
    }


def create_budget(db: Session, category: str, month: int, year: int, amount: float):
    new_budget = Budget(category=category, month=month, year=year, amount=amount)
    print("new_budget",new_budget)
    db.add(new_budget)
    db.commit()
    return {"message": f"Budget set for {category} ({month}/{year}): ₹{amount:.2f}"}


def generate_monthly_report(db: Session, month: int, year: int):
    expenses = (
        db.query(Expense.category, func.sum(Expense.amount))
        .filter(func.strftime("%m", Expense.date) == f"{month:02d}")
        .filter(func.strftime("%Y", Expense.date) == str(year))
        .group_by(Expense.category)
        .all()
    )
    budgets = db.query(Budget).filter(Budget.month == month, Budget.year == year).all()

    report = []
    for category, total in expenses:
        budget = next((b.amount for b in budgets if b.category == category), None)
        status = "✅ Within Budget"
        if budget:
            if total > budget:
                status = "🚨 Over Budget"
            elif total > 0.9 * budget:
                status = "⚠️ Nearly Exceeded"
        else:
            status = "ℹ️ No Budget Set"

        report.append({
            "category": category,
            "spent": total,
            "budget": budget if budget else "-",
            "status": status
        })
    return report
