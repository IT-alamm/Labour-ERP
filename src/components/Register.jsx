import { useState } from "react";

const GoogleForm = () => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    color: "",
    price: ""
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8182/product/saveProduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("Server Response:", result);
      alert("Submitted successfully ✅");

      // clear form
      setFormData({
        id: "",
        name: "",
        color: "",
        price: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Add Data</h2>

        <label className="block mb-2 font-medium">ID:</label>
        <input
          type="text"
          name="id"
          value={formData.id}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-4"
          required
        />

        <label className="block mb-2 font-medium">Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-4"
          required
        />

        <label className="block mb-2 font-medium">Color:</label>
        <input
          type="text"
          name="color"
          value={formData.color}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-4"
          required
        />

        <label className="block mb-2 font-medium">Price:</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default GoogleForm;
