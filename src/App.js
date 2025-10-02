import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Tea grades with their prices per gram
  const teaGrades = {
    A: 0.8, // ₹0.8 per gram
    B: 0.6, // ₹0.6 per gram
    C: 0.4, // ₹0.4 per gram
    D: 0.2, // ₹0.2 per gram
  };

  // store quantity for each grade
  const [quantities, setQuantities] = useState({
    A: "",
    B: "",
    C: "",
    D: "",
  });

  const [bill, setBill] = useState(null);

  // update quantity for a grade
  const handleQuantityChange = (grade, value) => {
    setQuantities((prev) => ({
      ...prev,
      [grade]: value,
    }));
  };

  // calculate total
  const handleCalculate = () => {
    let items = [];
    let total = 0;

    Object.keys(teaGrades).forEach((grade) => {
      const qty = parseFloat(quantities[grade]);
      if (qty > 0) {
        const price = qty * teaGrades[grade];
        total += price;
        items.push({
          grade,
          qty,
          price: price.toFixed(2),
        });
      }
    });

    setBill({
      items,
      total: total.toFixed(2),
    });
  };

  // clear all inputs and bill
  const handleClear = () => {
    setQuantities({ A: "", B: "", C: "", D: "" });
    setBill(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 p-6">
      <h1 className="text-2xl font-bold mb-6">Tea Grading System</h1>

      {/* Inputs for all grades */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {Object.keys(teaGrades).map((grade) => (
          <div key={grade} className="flex flex-col">
            <label className="mb-1 font-medium">
              Grade {grade} (₹{teaGrades[grade]}/g)
            </label>
            <input
              type="number"
              value={quantities[grade]}
              onChange={(e) => handleQuantityChange(grade, e.target.value)}
              placeholder="grams"
              className="border p-2 rounded"
            />
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleCalculate}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Calculate Bill
        </button>
        <button
          onClick={handleClear}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
        >
          Clear All
        </button>
      </div>

      {/* Bill Summary */}
      {bill && (
        <div className="mt-8 w-full max-w-md bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Bill Summary</h2>
          <ul className="divide-y divide-gray-300">
            {bill.items.map((item, index) => (
              <li key={index} className="py-2 flex justify-between">
                <span>
                  {item.qty}g of Grade {item.grade}
                </span>
                <span>₹{item.price}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 text-xl font-bold text-right">
            Total: ₹{bill.total}
          </div>
        </div>
      )}
    </div>
  );
}
