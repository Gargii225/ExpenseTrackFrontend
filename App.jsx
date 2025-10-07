import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Login from "./assets/components/Login";
import Register from "./assets/components/Register";
import WelcomePage from "./assets/components/WelcomePage";
import AddExpense from "./assets/components/AddExpense";
import ExpenseList from "./assets/components/ExpenseList";
import UpdateExpense from "./assets/components/UpdateExpense";
import Navbar from "./assets/components/Navbar";

const AppWrapper = () => {
  const location = useLocation();

  // List of paths where navbar should NOT be shown
  const noNavbarPaths = ["/", "/login", "/register"];

  // Check if current path is in noNavbarPaths
  const showNavbar = !noNavbarPaths.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Register />} /> {/* Default page */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/update-expense/:id" element={<UpdateExpense />} />
        </Routes>
      </div>
    </>
  );
};

const App = () => (
  <Router>
    <AppWrapper />
  </Router>
);

export default App;