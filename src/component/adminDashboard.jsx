import React, { useState } from "react";
import { NavLink, useNavigate, Routes, Route } from "react-router-dom";
import "../assets/css/AdminDashboard.css";
import AdminSidebar from "../component/adminsidebar";
import AddStudent from "../component/addstudent";
import WellcomeAdmin from "../component/wellcomeAdmin";
import ViewAllUser from "../component/viewalluser"; 
import AddCategory from "../component/addcategory";
import ViewCategory from "../component/viewcategory";
import AddBook from "../component/addbook";
import logo2 from "../assets/images/logo81.png";
import { logoutUser } from "../services/service";

const AdminDashboard = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
  try {
    const res = await logoutUser();
    if (res.data.success) {
      navigate("/login");
    }
  } catch (err) {
    console.error("Logout failed:", err);
  }
};

  return (
    <>
      <nav className="admin-navbar">
        <div className="admin-navbar-container">
          <span className="admin-navbar-logo">
            <img src={logo2} alt="Logo" className="admin-navbar-logo-img" />
            <span className="admin-navbar-logo-title">LMS</span>
          </span>
          <button
            className="admin-navbar-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          <ul className={`admin-navbar-links${menuOpen ? " open" : ""}`}>
            <li>
              <NavLink
                to="/"
                className="admin-navbar-link nav-btn"
                onClick={() => setMenuOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <i className="bi bi-house-fill" style={{ fontSize: "1.3rem" }}></i>
                Home
              </NavLink>
            </li>
            <li>
              <button
                className="admin-navbar-link nav-btn1"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right" style={{ fontSize: "1.3rem" }}></i>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>
      <div style={{ display: "flex" }}>
        <AdminSidebar />
        <div
          className="dashboard-content"
          style={{
            flex: 1,
          }}
        >
          <Routes>
            <Route path="/adminDashboard" element={<WellcomeAdmin />} />
            <Route path="add-student" element={<AddStudent />} />
            <Route path="view-all-users" element={<ViewAllUser />} />
            <Route path="add-category" element={<AddCategory />} />
            <Route path="view-category" element={<ViewCategory />} />
            <Route path="add-book" element={<AddBook />} />
            {/* Add other routes here */}
          </Routes>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;