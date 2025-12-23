import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box10 = () => {
  const [formData, setFormData] = useState({
    languages: "",
    Slug: "",
    category: "",
    image: null,
    role: "Super Admin",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("New user added successfully!");
  };

  return (
    <div className="container-fluid p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">New Products</h2>
        <span className="text-secondary">Home / New Products</span>
      </div>

      <div className="bg-light p-4 rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">Add New Products</h5>
          <button className="btn btn-dark">All Events</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Languages select */}
          <div className="mb-3">
            <label>Languages</label>
            <select
              className="form-select"
              name="languages"
              value={formData.languages}
              onChange={handleChange}
            >
              <option value="">Select Languages</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Title */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Title</label>
            <input
              type="text"
              name="name"
              placeholder="Title"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Slug */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Slug</label>
            <input
              type="text"
              name="Slug"
              placeholder="Enter Your Slug"
              value={formData.Slug}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>


          {/* Category select */}
          <div className="mb-3">
            <label>Icon Type</label>
            <select
              className="form-select"
              name="Icon Type"
              value={formData.IconType}
              onChange={handleChange}
            >
              <option value="">Select Icon Type</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="mb-3">
              <label>Meta Description</label>
              <textarea
                className="form-control"
                placeholder="Meta Description"
              ></textarea>
            </div>

          <div className="mb-3">
            <label> Category</label>
            <select
              className="form-select"
              name=" Category"
              value={formData.Category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="mb-3">
            <label> Price Plans</label>
            <select
              className="form-select"
              name=" PricePlans"
              value={formData.PricePlans}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Time */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Order</label>
            <input
              type="text"
              name="Order"
              placeholder="Enter Your Order"
              value={formData.Order}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select
              className="form-select"
              name="Status"
              value={formData.Status}
              onChange={handleChange}
            >
              <option value="">Publish</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>   

          {/* Image upload */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Image</label>
            <div className="d-flex align-items-center gap-2">
              <label className="btn btn-info text-white">
                Upload Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
              <small className="text-muted">Recommended image size 200x200</small>
            </div>
          </div>


          {/* Submit button */}
          <button type="submit" className="btn btn-primary px-4">
            Add New Events
          </button>
        </form>
      </div>

      <footer className="text-center mt-4 text-muted small">
        © 2025 All Right Reserved. Dream Modular Furnitures. Made With ❤️ By
        Digitron Softwares.
      </footer>
    </div>
  );
};

export default Box10;
