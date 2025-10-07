import React from "react";
import AddExpense from "./components/AddExpense";
import SetBudget from "./components/SetBudget";
import Report from "./components/Report";

export default function App() {
  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-4">Expense Tracker</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <AddExpense />
          <SetBudget />
        </div>
        <div>
          <Report />
          
        </div>
      </div>
    </div>
  );
}
