import React, { useState, useEffect, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../assets/css/viewalluser.css";
import { viewAllUsers, deleteUser } from "../services/service";

const rowsPerPage = 5;

const ViewAllUser = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [userData, saveData] = useState([]);

  // Backend se data fetch
  useEffect(() => {
    async function fetchData() {
      try {
        let { data } = await viewAllUsers();
        saveData(data.userData || []); // array store
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }
    fetchData();
  }, []);

  // Search filter
  const filteredUsers = useMemo(() => {
    return userData.filter(
      (u) =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, userData]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Delete handler
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const { data } = await deleteUser(id);
        if (data.success) {
          saveData(data.userData || []);
        } else {
          alert("Delete failed");
        }
      } catch (err) {
        alert("Error deleting user");
      }
    }
  };

  // Update handler
  const handleUpdate = (id) => {
    alert(`Update user with ID: ${id}`);
  };

  return (
    <div className="container mt-4">
      <div id="viewUsers">
        <h2 className="mb-4 fw-bold text-gradient">📄 View Users</h2>

        {/* Search bar */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover">
            <thead>
              <tr>
                <th>Sr No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Admission</th>
                <th>Role</th>
                <th>Delete</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center">
                    No users found.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((item, index) => (
                  <tr key={index}>
                    <td style={{ textAlign: "center" }}>
                      {(page - 1) * rowsPerPage + index + 1}
                    </td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.password}</td>
                    <td>
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString("en-IN")
                        : ""}
                    </td>
                    <td>{item.role}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-link text-danger"
                        title="Delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-link text-primary"
                        title="Update"
                        onClick={() => handleUpdate(item.id)}
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-center">
          <nav>
            <ul className="pagination" id="paginationControls">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Prev
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${page === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default ViewAllUser;
