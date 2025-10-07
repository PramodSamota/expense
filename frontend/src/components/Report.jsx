import React, { useState } from "react";
import { getReport } from "../api";

export default function Report() {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [report, setReport] = useState([]);
  const [msg, setMsg] = useState(null);

  async function fetchReport(e) {
    e?.preventDefault();
    if (!month || !year) {
      setMsg("Month and year required.");
      return;
    }
    setMsg(null);
    try {
      const res = await getReport(parseInt(month), parseInt(year));
      console.log("report",res)
      setReport(res);
    } catch (err) {
        console.log(err);
      setMsg("Failed to load report.");
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-2">Monthly Report</h2>
      <form onSubmit={fetchReport} className="flex gap-2 items-end">
        <input className="input" value={month} onChange={(e) => setMonth(e.target.value)} placeholder="MM" />
        <input className="input" value={year} onChange={(e) => setYear(e.target.value)} placeholder="YYYY" />
        <button className="btn" type="submit">Get Report</button>
      </form>

      {msg && <div className="mt-3 text-red-600">{msg}</div>}

      {report.length > 0 && (
        <table className="mt-4 w-full text-left">
          <thead>
            <tr>
              <th className="pb-2">Category</th>
              <th className="pb-2">Spent</th>
              <th className="pb-2">Budget</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {report.map((r, idx) => (
              <tr key={idx} className="border-t">
                <td className="py-2">{r.category}</td>
                <td className="py-2">{r.spent}</td>
                <td className="py-2">{r.budget ?? "-"}</td>
                <td className="py-2">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
