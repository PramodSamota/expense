import React, { useState } from "react";
import { addExpense } from "../api";

export default function AddExpense({ onSaved }) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState(null);

  async function handleSave(e) {
    e.preventDefault();
    if (!category || !amount) {
      setMsg({ type: "error", text: "Category and amount are required." });
      return;
    }

    try {
      const payload = { category, amount: parseFloat(amount), description };
      const res = await addExpense(payload);
      console.log(res);
      setMsg({ type: "success", text: res.alert || res.message });
      setCategory("");
      setAmount("");
      setDescription("");
      if (onSaved) onSaved();
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data || err.message });
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-2">Add Expense</h2>
      {msg && (
        <div className={`p-2 mb-3 rounded ${msg.type === "error" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
          {msg.text}
        </div>
      )}
      <form onSubmit={handleSave} className="space-y-3">
        <input className="input" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category (e.g., Food)" />
        <input className="input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" type="number" step="0.01" />
        <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" />
        <div className="flex gap-2">
          <button className="btn" type="submit">Save Expense</button>
        </div>
      </form>
    </div>
  );
}
