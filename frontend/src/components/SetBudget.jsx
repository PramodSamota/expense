import React, { useState, useEffect } from "react";
import { setBudget, getBudgets } from "../api";

export default function SetBudget() {
  const [category, setCategory] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState(null);
  const [budgets, setBudgets] = useState([]);

  // Load budgets when component mounts
  useEffect(() => {
    fetchBudgets();
  }, []);

  async function fetchBudgets() {
    try {
      const res = await getBudgets();
      setBudgets(res);
    } catch (err) {
      console.error("Failed to load budgets", err);
    }
  }

  async function handleSet(e) {
    e.preventDefault();
    if (!category || !month || !year || !amount) {
      setMsg({ type: "error", text: "All fields are required." });
      return;
    }
    try {
      const payload = {
        category,
        month: parseInt(month),
        year: parseInt(year),
        amount: parseFloat(amount),
      };
      const res = await setBudget(payload);
      setMsg({ type: "success", text: res.message });
      setCategory(""); setMonth(""); setYear(""); setAmount("");
      await fetchBudgets(); // refresh table
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data || err.message });
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-2">Set Budget</h2>
      {msg && (
        <div className={`p-2 mb-3 rounded ${msg.type === "error" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
          {msg.text}
        </div>
      )}
      <form onSubmit={handleSet} className="space-y-2 mb-4">
        <input className="input" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
        <div className="flex gap-2">
          <input className="input" value={month} onChange={(e) => setMonth(e.target.value)} placeholder="Month (MM)" />
          <input className="input" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year (YYYY)" />
        </div>
        <input className="input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Budget Amount" type="number" />
        <button className="btn" type="submit">Set Budget</button>
      </form>

      {/* Budget Table */}
      <h3 className="text-md font-semibold mb-2">Current Budgets</h3>
      {budgets.length === 0 ? (
        <p className="text-sm text-gray-600">No budgets added yet.</p>
      ) : (
        <table className="w-full text-sm text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Month</th>
              <th className="p-2 border">Year</th>
              <th className="p-2 border">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((b) => (
              <tr key={b.id} className="border-t">
                <td className="p-2 border">{b.category}</td>
                <td className="p-2 border">{b.month}</td>
                <td className="p-2 border">{b.year}</td>
                <td className="p-2 border">{b.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
