import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddLabour() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [expense, setExpense] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const labour = {
      name,
      date,
      expense: parseFloat(expense),
      registered: true,
      days: 0,
    };

    try {
      const res = await fetch("http://localhost:8182/api/labours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(labour),
      });

      if (res.ok) {
        alert("✅ Labour added successfully!");
        navigate("/");
      } else {
        alert("❌ Failed to add labour!");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server error! Check backend.");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">➕ Add Labour</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white shadow p-6 rounded-lg"
      >
        <label className="block mb-2">Name:</label>
        <input
          type="text"
          className="border p-2 w-full mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="block mb-2">Date:</label>
        <input
          type="date"
          className="border p-2 w-full mb-4 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label className="block mb-2">Expense:</label>
        <input
          type="number"
          className="border p-2 w-full mb-4 rounded"
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
          required
        />

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
