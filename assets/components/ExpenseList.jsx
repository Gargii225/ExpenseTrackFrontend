// src/components/ExpenseList.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ExpenseList() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(""); // For success messages

  const userEmail = localStorage.getItem("userEmail") || "";

  // Fetch expenses from backend
  useEffect(() => {
    async function fetchExpenses() {
      try {
        if (!userEmail) {
          setError("User email not found. Please login again.");
          return;
        }
        const res = await axios.get(
          `http://localhost:8080/api/expenses/list?userEmail=${encodeURIComponent(
            userEmail
          )}`
        );
        setExpenses(res.data);
      } catch (error) {
        setError("Failed to load expenses: " + (error.response?.data || error.message));
      }
    }

    fetchExpenses();
  }, [userEmail]);

  // Delete an expense
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await axios.delete(`http://localhost:8080/api/expenses/delete/${id}`);
        setExpenses(expenses.filter((expense) => expense.id !== id));
        setMessage("🗑 Expense deleted successfully!");
        setTimeout(() => setMessage(""), 2000);
      } catch (error) {
        setError("Failed to delete expense: " + (error.response?.data || error.message));
      }
    }
  };

  // Navigate to update page
  const handleUpdate = (id) => {
    navigate(`/update-expense/${id}`);
  };

  return (
    <div className="container-fluid mt-3" style={{ height: "90vh", overflowY: "auto", padding: 0 }}>
      <h2 className="mb-4 text-center">Expense List</h2>

      {/* Show messages */}
      {message && <div className="alert alert-success text-center py-2">{message}</div>}
      {error && <div className="alert alert-danger text-center py-2">{error}</div>}

      {expenses.length === 0 ? (
        <p className="text-center">No expenses found.</p>
      ) : (
        <table className="table table-striped table-bordered w-100" style={{ tableLayout: "fixed" }}>
          <thead className="table-dark">
            <tr>
              <th style={{ width: "20%" }}>Name</th>
              <th style={{ width: "15%" }}>Amount (₹)</th>
              <th style={{ width: "20%" }}>Date</th>
              <th style={{ width: "30%" }}>Description</th>
              <th style={{ width: "15%" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(({ id, name, amount, date, description }) => (
              <tr key={id}>
                <td style={{ wordWrap: "break-word" }}>{name}</td>
                <td>{amount.toFixed(2)}</td>
                <td>{date}</td>
                <td style={{ wordWrap: "break-word" }}>{description}</td>
                <td>
                  <div className="d-flex gap-2 justify-content-center">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleUpdate(id)}
                      style={{ minWidth: "70px" }}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(id)}
                      style={{ minWidth: "70px" }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
