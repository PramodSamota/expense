import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const client = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export async function addExpense(payload) {
  const res = await client.post("/expenses/", payload);
  //   console.log("addExpense", res.data);

  return res.data;
}

export async function setBudget(payload) {
  const res = await client.post("/budgets/", payload);
  //   console.log("setBuget", res.data);
  return res.data;
}

export async function getReport(month, year) {
  const res = await client.get(`/reports/${month}/${year}`);
  //   console.log("report", res.data);

  return res.data;
}

export async function getBudgets() {
  const res = await client.get("/budgets/");
  return res.data;
}
