import React, { useEffect, useState } from "react";

export default function AddExpense() {
  const [labours, setLabours] = useState([]);
  const [selectedLabour, setSelectedLabour] = useState("");
  const [expense, setExpense] = useState("");

  // ✅ Fetch all labours
  useEffect(() => {
    const fetchLabours = async () => {
      try {
        const res = await fetch("http://localhost:8182/api/labours");
        if (!res.ok) throw new Error("Failed to fetch labours");
        const data = await res.json();
        setLabours(data);
      } catch (err) {
        alert("⚠️ Error fetching labours. Check backend (port 8182).");
        console.error(err);
      }
    };

    fetchLabours();
  }, []);

  // ✅ Handle expense submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLabour || expense === "") {
      alert("⚠️ Please select a labour and enter expense amount.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8182/api/labours/${selectedLabour}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expense: parseFloat(expense) }),
      });

      if (res.ok) {
        alert("✅ Expense updated successfully!");
        setExpense("");
        setSelectedLabour("");
      } else {
        alert("❌ Failed to update expense.");
      }
    } catch (err) {
      console.error("Error updating expense:", err);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold text-purple-700 mb-4">
        💰 Add / Update Labour Expense
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md"
      >
        {/* Select Labour */}
        <label className="block mb-2 font-medium text-gray-700">
          Select Labour:
        </label>
        <select
          value={selectedLabour}
          onChange={(e) => setSelectedLabour(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        >
          <option value="">-- Choose Labour --</option>
          {labours.map((labour) => (
            <option key={labour.id} value={labour.id}>
              {labour.name}
            </option>
          ))}
        </select>

        {/* Expense Input */}
        <label className="block mb-2 font-medium text-gray-700">
          Enter Expense (₹):
        </label>
        <input
          type="number"
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
          className="border p-2 rounded w-full mb-4"
          placeholder="e.g. 1500"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 w-full"
        >
          💾 Submit Expense
        </button>
      </form>
    </div>
  );
}
