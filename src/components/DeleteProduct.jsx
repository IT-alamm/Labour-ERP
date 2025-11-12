import { useState } from "react";

const DeleteProduct = () => {
  const [productId, setProductId] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!productId) {
      alert("Please enter a valid Product ID");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8182/product/deleteProductById/${productId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (response.ok) {
        alert(`✅ Product with ID ${productId} deleted successfully!`);
        setProductId("");
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Something went wrong while deleting ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <form
        onSubmit={handleDelete}
        className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-center mb-4 text-red-600">
          Delete Product
        </h2>

        <label className="block mb-2 font-medium">Enter Product ID:</label>
        <input
          type="text"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          placeholder="e.g. 101"
          className="w-full border rounded-lg p-2 mb-4"
        />

        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
        >
          Delete
        </button>
      </form>
    </div>
  );
};

export default DeleteProduct;
