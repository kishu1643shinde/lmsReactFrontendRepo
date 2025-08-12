import React, { useState, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../assets/css/viewalluser.css"; 

const rowsPerPage = 5;

const ViewCategory = ({ categoryData = [] }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filtered categories
  const filtered = useMemo(() => {
    return categoryData.filter(cat =>
      cat.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categoryData, search]);

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Handlers
  const handleSearch = e => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleDelete = id => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      // TODO: Implement delete logic (API call)
      alert(`Delete category with id: ${id}`);
    }
  };

  return (
    <div className="container-fluid mt-4  px-3">
      <div className="row">
        <div className="col-12" id="viewUsers">
          <h2 className="mb-4 fw-bold text-gradient">
            📄 View Categories
          </h2>

          {/* Search Bar */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search by category name..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover w-100 category-table">
              <thead>
                <tr>
                  <th>Sr No.</th>
                  <th>Name</th>
                  <th>Delete</th>
                  <th>Update</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">No categories found.</td>
                  </tr>
                ) : (
                  paginated.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="text-center">{(currentPage - 1) * rowsPerPage + idx + 1}</td>
                      <td>{item.name}</td>
                      <td className="text-center">
                        <a
                          href="#"
                          className="text-danger category-action"
                          title="Delete"
                          onClick={e => {
                            e.preventDefault();
                            handleDelete(item.id);
                          }}
                        >
                          <i className="bi bi-trash-fill"></i>
                        </a>
                      </td>
                      <td className="text-center">
                        <a
                          href={`/updateCat?id=${item.id}`}
                          className="text-primary category-action"
                          title="Update"
                        >
                          <i className="bi bi-pencil-square"></i>
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="mt-4 d-flex justify-content-center">
            <nav>
              <ul className="pagination" id="paginationControls">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <a className="page-link" href="#" onClick={e => {
                    e.preventDefault();
                    if (currentPage > 1) setCurrentPage(currentPage - 1);
                  }}>Prev</a>
                </li>
                {Array.from({ length: totalPages }, (_, i) => (
                  <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                    <a className="page-link" href="#" onClick={e => {
                      e.preventDefault();
                      setCurrentPage(i + 1);
                    }}>{i + 1}</a>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages || totalPages === 0 ? "disabled" : ""}`}>
                  <a className="page-link" href="#" onClick={e => {
                    e.preventDefault();
                    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                  }}>Next</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCategory;