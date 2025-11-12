

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LabourAttendance() {
  const [labours, setLabours] = useState([]);
  const [selectedAttendance, setSelectedAttendance] = useState({}); // { [labourId]: { [day]: boolean } }
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1); // 1-12
  const navigate = useNavigate();

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  // -- Load labours; pre-check first `days` boxes per labour
  const fetchLabours = async () => {
    try {
      const res = await fetch("http://localhost:8182/api/labours");
      if (!res.ok) throw new Error("Failed to fetch labours");
      const data = await res.json();
      setLabours(data);

      const map = {};
      data.forEach((l) => {
        const count = Number(l.days) || 0;
        map[l.id] = {};
        daysInMonth.forEach((d) => {
          map[l.id][d] = d <= count; // first N days checked
        });
      });
      setSelectedAttendance(map);
    } catch (err) {
      console.error(err);
      alert("⚠️ Error fetching data. Check backend (port 8182).");
    }
  };

  // -- Toggle single checkbox
  const markAttendance = (labourId, day) => {
    setSelectedAttendance((prev) => ({
      ...prev,
      [labourId]: {
        ...(prev[labourId] || {}),
        [day]: !prev?.[labourId]?.[day],
      },
    }));
  };

  // -- Submit: send only the COUNT (matches your backend today)
  const submitAttendance = async () => {
    try {
      // build and send one PUT per labour
      for (const labourId of Object.keys(selectedAttendance)) {
        const daysChecked = Object.values(selectedAttendance[labourId] || {}).filter(Boolean).length;

        const res = await fetch(`http://localhost:8182/api/labours/${labourId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ days: daysChecked }),
        });
        if (!res.ok) throw new Error(await res.text());
      }

      // optional: reload to reflect saved counts
      await fetchLabours();
      alert("✅ Attendance submitted successfully!");
    } catch (err) {
      console.error("Error submitting attendance:", err);
      alert("❌ Failed to submit attendance!");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-blue-900 text-white p-5 flex flex-col gap-4 shadow-lg">
        <h2 className="text-xl font-bold mb-2 border-b border-blue-700 pb-2">👷 Menu</h2>

        <div className="flex gap-2">
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-24 text-black rounded px-2 py-1"
          />
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => {
              const m = Math.min(12, Math.max(1, Number(e.target.value)));
              setMonth(m);
            }}
            className="w-16 text-black rounded px-2 py-1"
          />
        </div>

        <button onClick={fetchLabours} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-left">
          📋 List
        </button>

        <button onClick={() => navigate("/add-labour")} className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded text-left">
          ➕ Add Labour
        </button>

        <button onClick={submitAttendance} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-left">
          ✅ Submit Attendance
        </button>

        <button onClick={() => navigate("/add-expense")} className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-left">
          💰 Add Expense
        </button>

        <button onClick={() => navigate("/delete-labour")} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-left">
          🗑️ Delete Labour
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">👷 Labour Attendance Tracker</h1>

        {labours.length > 0 ? (
          <div className="overflow-auto bg-white rounded-lg shadow">
            <table className="border w-full text-center">
              <thead className="bg-gray-200 sticky top-0">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Expense (₹)</th>
                  {daysInMonth.map((day) => (
                    <th key={day} className="p-2 border">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {labours.map((labour) => (
                  <tr key={labour.id}>
                    <td className="border p-2">{labour.id}</td>
                    <td className="border p-2 font-semibold">{labour.name}</td>
                    <td className="border p-2 text-green-700 font-semibold">₹{labour.expense || 0}</td>
                    {daysInMonth.map((day) => (
                      <td key={`${labour.id}-${day}`} className="border p-1">
                        <input
                          type="checkbox"
                          checked={!!selectedAttendance[labour.id]?.[day]}
                          onChange={() => markAttendance(labour.id, day)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 mt-4">
            Select year/month (optional) and click “List” to load labours and mark attendance.
          </p>
        )}
      </div>
    </div>
  );
}

