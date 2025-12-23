import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box3 = () => {
  const [formData, setFormData] = useState({
    languages: "",
    Slug: "",
    name: "",
    Meta: "",
    jobPosition: "",
    companyName: "",
    Vacancy: "",
    Salary: "",
    SalaryDate: "",
    applicationFee: "",
    role: "Super Admin",
    image: null,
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
        <h2 className="fw-bold">New Job Post</h2>
        <span className="text-secondary">Home / New Job Post</span>
      </div>

      <div className="bg-light p-4 rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">Add New Job Post</h5>
          <button className="btn btn-dark">All Admin</button>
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

          {/* Meta */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Meta</label>
            <input
              type="text"
              name="Meta"
              placeholder="Enter Your Meta"
              value={formData.Meta}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Job Position */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Job Position</label>
            <input
              type="text"
              name="jobPosition"
              placeholder="Enter Job Position"
              value={formData.jobPosition}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Company Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Company Name</label>
            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              value={formData.companyName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Vacancy (read-only) */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Vacancy</label>
            <input
              type="text"
              value={formData.Vacancy}
              className="form-control bg-light"
              readOnly
            />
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
              <small className="text-muted">
                Recommended image size 200x200
              </small>
            </div>
          </div>

          {/* Submit button */}
          <button type="submit" className="btn btn-primary px-4">
            Add New Job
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

export default Box3;