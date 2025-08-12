import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../assets/css/addbook.css";

const AddBook = ({ categories = [], msg }) => {
  const [showModal, setShowModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [modalMsg, setModalMsg] = useState("");
  const [categoryList, setCategoryList] = useState(categories);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [formMsg, setFormMsg] = useState(msg);

  // Hide success message after 3 seconds
  React.useEffect(() => {
    if (formMsg) {
      const timer = setTimeout(() => setFormMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [formMsg]);

  // Handle modal open/close
  const handleShowModal = () => {
    setShowModal(true);
    setModalMsg("");
    setNewCategoryName("");
  };
  const handleCloseModal = () => setShowModal(false);

  // Handle category addition
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      const res = await fetch("/addNewCategory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });
      const data = await res.json();
      if (data.success && data.category) {
        setCategoryList([...categoryList, data.category]);
        setSelectedCategory(data.category.id);
        setModalMsg(
          <div className="alert alert-success mt-3 text-center" role="alert">
            <i className="bi bi-check-circle-fill"></i> Category added successfully!
          </div>
        );
        setTimeout(() => {
          setModalMsg("");
          handleCloseModal();
        }, 2000);
      } else {
        setModalMsg(
          <div className="alert alert-danger mt-3 text-center" role="alert">
            Category add failed!
          </div>
        );
      }
    } catch {
      setModalMsg(
        <div className="alert alert-danger mt-3 text-center" role="alert">
          Category add failed!
        </div>
      );
    }
  };

  // Handle form submit (replace with your API logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    setFormMsg("Book added successfully!");
  };

  return (
    <div className="book-container bg-light">
      <div className="card shadow w-100">
        <div className="card-body custom_width">
          <h2 className="card-title text-center mb-4">Add New Book</h2>
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="title" className="form-label">
                  Title <span className="text-danger">*</span>
                </label>
                <input type="text" id="title" name="title" className="form-control" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="author" className="form-label">
                  Author <span className="text-danger">*</span>
                </label>
                <input type="text" id="author" name="author" className="form-control" required />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="publisher" className="form-label">Publisher</label>
                <input type="text" id="publisher" name="publisher" className="form-control" />
              </div>
              <div className="col-md-6">
                <label htmlFor="isbn" className="form-label">ISBN</label>
                <input type="text" id="isbn" name="isbn" className="form-control" />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="category" className="form-label">Category</label>
                <div className="input-group mb-3 category-group">
                  <select
                    id="category"
                    name="category"
                    className="form-select"
                    required
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                  >
                    <option value="">-- Select Category --</option>
                    {categoryList.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    title="Add Category"
                    onClick={handleShowModal}
                  >
                    <i className="bi bi-plus-circle"></i>
                  </button>
                </div>
              </div>
              <div className="col-md-6">
                <label htmlFor="status" className="form-label">Status</label>
                <select id="status" name="status" className="form-select">
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="total_copies" className="form-label">
                  Total Copies <span className="text-danger">*</span>
                </label>
                <input type="number" id="total_copies" name="total_copies" className="form-control" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="available_copies" className="form-label">
                  Available Copies <span className="text-danger">*</span>
                </label>
                <input type="number" id="available_copies" name="available_copies" className="form-control" required />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="image" className="form-label">Upload Image</label>
              <input type="file" id="image" name="image" className="form-control" accept="image/*" />
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary">Add Book</button>
            </div>
            {formMsg && (
              <div className="alert alert-success mt-3 text-center" role="alert">
                <i className="bi bi-check-circle-fill"></i> {formMsg}
              </div>
            )}
          </form>

          {/* Modal */}
          {showModal && (
            <div className="modal-backdrop">
              <div className="modal-dialog">
                <form className="modal-content" onSubmit={handleAddCategory}>
                  <div className="modal-header">
                    <h5 className="modal-title">Add Category</h5>
                    <button type="button" className="btn-close" onClick={handleCloseModal}></button>
                  </div>
                  <div className="modal-body">
                    <input
                      type="text"
                      className="form-control"
                      id="newCategoryName"
                      placeholder="Category Name"
                      required
                      value={newCategoryName}
                      onChange={e => setNewCategoryName(e.target.value)}
                    />
                    <div id="modalCategoryMsg">{modalMsg}</div>
                  </div>
                  <div className="modal-footer">
                    <button type="submit" className="btn btn-primary">Add</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddBook;