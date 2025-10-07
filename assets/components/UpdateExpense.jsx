// src/components/UpdateExpense.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Toast, ToastContainer } from "react-bootstrap";

export default function UpdateExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState({
    name: "",
    amount: "",
    date: "",
    description: "",
  });

  const [validated, setValidated] = useState(false);
  const [toastConfig, setToastConfig] = useState({ show: false, message: "", bg: "success" });

  // Show toast helper
  const showToast = (message, bg = "success", duration = 1500, callback) => {
    setToastConfig({ show: true, message, bg });
    if (callback) {
      setTimeout(() => callback(), duration);
    }
  };

  // Fetch expense data on mount
  useEffect(() => {
    async function fetchExpense() {
      try {
        const res = await axios.get(`http://localhost:8080/api/expenses/${id}`);
        setExpense({
          name: res.data.name,
          amount: res.data.amount,
          date: res.data.date,
          description: res.data.description,
        });
      } catch (err) {
        showToast("❌ Expense not found", "danger", 1500, () => navigate("/expenses"));
      }
    }

    fetchExpense();
  }, [id, navigate]);

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);

    try {
      await axios.put(`http://localhost:8080/api/expenses/update/${id}`, {
        name: expense.name,
        amount: parseFloat(expense.amount),
        date: expense.date,
        description: expense.description,
      });

      showToast("✅ Expense updated successfully!", "success", 1500, () => navigate("/expenses"));
    } catch (err) {
      showToast(
        `❌ Failed to update expense: ${err.response?.data || err.message}`,
        "danger"
      );
    }
  };

  return (
    <>
      <div className="container mt-5" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4 text-center">Update Expense</h2>
        <form
          noValidate
          className={validated ? "was-validated" : ""}
          onSubmit={handleSubmit}
        >
          {/* Name */}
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

          <button type="submit" className="btn btn-primary w-100">
            Update Expense
          </button>
        </form>
      </div>

      {/* Toast Notification */}
      <ToastContainer position="top-center" className="p-3">
        <Toast
          bg={toastConfig.bg}
          onClose={() => setToastConfig({ ...toastConfig, show: false })}
          show={toastConfig.show}
          delay={1500}
          autohide
        >
          <Toast.Body className="text-white text-center fw-bold">
            {toastConfig.message}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}
