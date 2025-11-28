"use client";
import { useState } from "react";
import { Upload } from "lucide-react";

export default function AddCourse() {
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); alert("Product added successfully!"); }, 1000);
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-sm border p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Add New Product</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="text" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Product Title" />
          <input type="number" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Price" />
          <textarea rows="4" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Description"></textarea>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700">{loading ? "Saving..." : "Add Product"}</button>
        </form>
      </div>
    </div>
  );
}