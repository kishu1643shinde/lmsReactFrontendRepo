import React, { useState } from "react";
import "../assets/css/addcategory.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const AddCategory = () => {
  const [categoryName, setCategoryName] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setMsg("Category added successfully!");
    setCategoryName("");
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="form-container">
      <h2 className="form-heading">➕ Add Category</h2>
      <form className="form-box" onSubmit={handleSubmit}>
        <div className="form-group">
          {/* <label htmlFor="categoryId">Category ID</label> */}
          <input type="hidden" id="categoryId" name="id" className="form-input" />
        </div>
        <div className="form-group">
          {/* <label htmlFor="categoryName">Category Name</label> */}
          <input
            type="text"
            id="categoryName"
            name="name"
            required
            className="form-input"
            placeholder="Enter category name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </div>
        <button type="submit" className="form-button">
          Add Category
        </button>
      </form>
      {msg && (
        <div className="alert alert-success mt-3" role="alert" style={{ fontWeight: 500, fontSize: "1.1rem" }}>
          <i className="bi bi-check-circle-fill"></i> {msg}
        </div>
      )}
    </div>
  );
};

export default AddCategory;