import { useState } from "react";

const LabourERP = () => {
  const [labourName, setLabourName] = useState("");
  const [attendance, setAttendance] = useState(Array(31).fill(false));
  const [expense, setExpense] = useState(0);

  // Handle attendance toggle
  const handleAttendance = (index) => {
    const newAttendance = [...attendance];
    newAttendance[index] = !newAttendance[index];
    setAttendance(newAttendance);
  };

  // Count total present days
  const totalPresent = attendance.filter((day) => day).length;

  // Submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: labourName,
      totalDaysPresent: totalPresent,
      expense,
      attendance,
    };

    try {
      const response = await fetch("http://localhost:8182/api/labour", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("✅ Submitted:", result);
      alert("Labour data submitted successfully!");

      // Clear
      setLabourName("");
      setAttendance(Array(31).fill(false));
      setExpense(0);
    } catch (error) {
      console.error("Error:", error);
      alert("Error submitting data!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Labour ERP System</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl"
      >
        <div className="mb-4">
          <label className="block font-medium mb-2">Labour Name:</label>
          <input
            type="text"
            value={labourName}
            onChange={(e) => setLabourName(e.target.value)}
            className="border rounded-lg p-2 w-full"
            required
          />
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Attendance (31 days)</h2>
          <div className="grid grid-cols-7 gap-2">
            {attendance.map((isPresent, index) => (
              <button
                type="button"
                key={index}
                onClick={() => handleAttendance(index)}
                className={`p-2 rounded-md ${
                  isPresent
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-2">Total Expense (₹):</label>
          <input
            type="number"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
            className="border rounded-lg p-2 w-full"
            required
          />
        </div>

        <div className="mb-4">
          <p className="font-semibold">
            ✅ Total Days Present: {totalPresent} / 31
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition"
        >
          Submit Labour Data
        </button>
      </form>
    </div>
  );
};

export default LabourERP;
