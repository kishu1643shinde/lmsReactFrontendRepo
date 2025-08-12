import React, { useState } from "react";

import "../assets/css/addstudent.css"; 
import { addUser } from "../services/service";
const AddStudent = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Simulate API call
    try {
      await addUser(form);
      setMsg("Student added successfully!");
    } catch (error) {
      setMsg("Error......");
    }

    setTimeout(() => setMsg(""), 3000);
    setForm({ name: "", email: "", password: "", role: "" });
    // You can replace above with actual API call
  };

  return (
     <div className="main-container">
    <div className="form-container">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          required
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          required
          autoComplete="off"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          required
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
        />
        <select name="role" required value={form.role} onChange={handleChange}>
          <option value="">Select Role</option>
          <option value="librarian">Librarian</option>
          <option value="student">Student</option>
          <option value="member">Member</option>
        </select>
        <button type="submit">Add Student</button>
      </form>
      {msg && (
        <div className="alert alert-success mt-3" role="alert" style={{ fontWeight: 500, fontSize: "1.1rem" }}>
          {/* You can use an icon library here if needed */}
          &#x2714; {msg}
        </div>
      )}
    </div>
    </div>
  );
};

export default AddStudent;
