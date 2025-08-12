import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../assets/css/AdminDashboard.css";
import "../assets/css/wellcomeadmin.css";

const WellcomeAdmin = ({ totalStudents = 0, totalBooks = 0, issuedBooks = 0, adminName = "Admin" }) => {
  return (
    <div className="dashboard-wrapper">
      <div className="welcome-header">
        Welcome, <span className="admin-name">{adminName}</span> <span className="emoji">👋</span>
      </div>
      <div className="card-container">
        <div className="card dashboard-card">
          <div className="card-body">
            <div className="dashboard-icon">
              <i className="bi bi-people-fill"></i>
            </div>
            <h4>Total Students ({totalStudents})</h4>
            <p>View and manage student records.</p>
          </div>
        </div>
        <div className="card dashboard-card">
          <div className="card-body">
            <div className="dashboard-icon">
              <i className="bi bi-book-half"></i>
            </div>
            <h4>Total Books ({totalBooks})</h4>
            <p>Check inventory of all books.</p>
          </div>
        </div>
        <div className="card dashboard-card">
          <div className="card-body">
            <div className="dashboard-icon">
              <i className="bi bi-journal-check"></i>
            </div>
            <h4>Issued Books ({issuedBooks})</h4>
            <p>Monitor all issued and returned books.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellcomeAdmin;