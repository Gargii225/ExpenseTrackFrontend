// src/components/Navbar.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("userEmail"); // Clear user email
    navigate("/login"); // Redirect to login page
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <span className="navbar-brand fw-bold">Expense Tracker</span>
      <button
        className="btn btn-danger ms-auto"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
}
