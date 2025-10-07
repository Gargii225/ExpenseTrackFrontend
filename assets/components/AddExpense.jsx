// src/components/AddExpense.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddExpense() {
  const navigate = useNavigate();

  const [expense, setExpense] = useState({
    name: "",
    amount: "",
    date: "",
    description: "",
  });

  const [validated, setValidated] = useState(false);
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("info");

  const userEmail = localStorage.getItem("userEmail") || "";

  // Handle input changes
  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setMessage("");

    try {
      // map frontend fields to backend fields
    const payload = {
  name: expense.name,
  amount: parseFloat(expense.amount),
  date: expense.date,  // must be in yyyy-MM-dd
  description: expense.description,
};
      const res = await axios.post(
        `http://localhost:8080/api/expenses/add?userEmail=${encodeURIComponent(
          userEmail
        )}`,
        payload
      );

      if (res.status === 200) {
        setMessage("✅ Expense added successfully!");
        setVariant("success");
        setTimeout(() => {
          navigate("/welcome");
        }, 1000);
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setMessage("❌ Invalid expense data.");
        setVariant("danger");
      } else {
        setMessage(error.response?.data || "⚠️ Failed to add");
        setVariant("warning");
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4 text-center">Add Expense</h2>

      {message && (
        <div className={`alert alert-${variant} text-center py-2`}>{message}</div>
      )}

      <form
        noValidate
        className={validated ? "was-validated" : ""}
        onSubmit={handleSubmit}
      >
        {/* Expense Name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Expense Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={expense.name}
            onChange={handleChange}
            required
          />
          <div className="invalid-feedback">Please enter expense name.</div>
        </div>

        {/* Amount */}
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">
            Amount
          </label>
          <input
            type="number"
            className="form-control"
            id="amount"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            required
            min="0.01"
            step="0.01"
          />
          <div className="invalid-feedback">Please enter a valid amount.</div>
        </div>

        {/* Date */}
        <div className="mb-3">
          <label htmlFor="date" className="form-label">
            Date
          </label>
          <input
  type="date"
  className="form-control"
  id="date"
  name="date"
  value={expense.date}
  onChange={handleChange}
  required
/>
          <div className="invalid-feedback">Please select a date.</div>
        </div>

        {/* Description */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="3"
            value={expense.description}
            onChange={handleChange}
            required
          />
          <div className="invalid-feedback">Please enter description.</div>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Add Expense
        </button>
      </form>
    </div>
  );
}
