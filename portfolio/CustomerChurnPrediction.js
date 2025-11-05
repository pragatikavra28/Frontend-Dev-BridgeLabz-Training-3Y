import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [formData, setFormData] = useState({
    gender: "",
    tenure: "",
    internetService: "",
    contract: "",
    monthlyCharges: "",
    totalCharges: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 👇 Change URL to your backend endpoint (Flask or Node)
      const res = await axios.post("http://localhost:5000/predict", formData);
      setResult(res.data.prediction); // expect "Churn" or "Stay"
    } catch (err) {
      console.error(err);
      setResult("Error");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Telecom Customer Churn Prediction
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4"
      >
        <div>
          <label className="block font-medium mb-1">Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Tenure (months)</label>
          <input
            type="number"
            name="tenure"
            value={formData.tenure}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Internet Service</label>
          <select
            name="internetService"
            value={formData.internetService}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select</option>
            <option value="DSL">DSL</option>
            <option value="Fiber optic">Fiber optic</option>
            <option value="No">No</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Contract Type</label>
          <select
            name="contract"
            value={formData.contract}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select</option>
            <option value="Month-to-month">Month-to-month</option>
            <option value="One year">One year</option>
            <option value="Two year">Two year</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Monthly Charges</label>
          <input
            type="number"
            name="monthlyCharges"
            value={formData.monthlyCharges}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Total Charges</label>
          <input
            type="number"
            name="totalCharges"
            value={formData.totalCharges}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict"}
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-white rounded-xl shadow text-center w-full max-w-md">
          {result === "Churn" ? (
            <h2 className="text-red-600 text-xl font-bold">
              🔴 Customer likely to churn
            </h2>
          ) : result === "Stay" ? (
            <h2 className="text-green-600 text-xl font-bold">
              🟢 Customer will stay
            </h2>
          ) : (
            <h2 className="text-gray-500 text-xl">⚠️ Something went wrong</h2>
          )}
        </div>
      )}
    </div>
  );
}
