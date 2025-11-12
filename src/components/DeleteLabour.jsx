import React, { useState } from "react";

export default function DeleteLabour() {
  const [labourId, setLabourId] = useState("");

  const handleDelete = async () => {
    if (!labourId) {
      alert("⚠️ Please enter a Labour ID");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8182/api/labours/${labourId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert(`🗑️ Labour with ID ${labourId} deleted successfully!`);
        setLabourId("");
      } else {
        alert("❌ Failed to delete labour. Check backend or ID.");
      }
    } catch (err) {
      console.error("Error deleting labour:", err);
      alert("⚠️ Server error while deleting labour.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
  <div className="bg-white shadow-md rounded-lg p-6 w-full sm:w-[400px] text-center">
    <h2 className="text-lg font-bold text-red-600 mb-4">🗑️ Delete Labour</h2>
    <input
      type="number"
      placeholder="Enter Labour ID"
      value={labourId}
      onChange={(e) => setLabourId(e.target.value)}
      className="border p-2 w-full rounded mb-3"
    />
    <button
      onClick={handleDelete}
      className="bg-red-600 text-white px-4 py-2 w-full rounded hover:bg-red-700"
    >
      Delete
    </button>
  </div>
</div>

  );
}
