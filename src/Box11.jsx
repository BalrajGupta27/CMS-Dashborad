import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box11 = () => {
  const [formData, setFormData] = useState({
    languages: "",
    Slug: "",
    name: "",
    Meta: "",
    category: "",
    jobPosition: "",
    companyName: "",
    Vacancy: "",
    Salary: "",
    Time: "",
    Cost: "",
    availableTickets: "",
    Organizer: "",
    OrganizerEmail: "",
    JobOrganizerPhone: "",
    JobOrganizerWebsite: "",
    venueLocation: "",
    VenuePhone: "",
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
        <h2 className="fw-bold">Add New Admin</h2>
        <span className="text-secondary">Home / Dashboard</span>
      </div>

      <div className="bg-light p-4 rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">Add User</h5>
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

          <div className="mb-3">
            <label className="form-label fw-semibold">Price</label>
            <input
              type="text"
              name="Price"
              placeholder="Enter Your Price"
              value={formData.Price}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Type</label>
            <input
              type="text"
              name="Type"
              placeholder="Enter Your Type"
              value={formData.Type}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
              <label>Meta Description</label>
              <textarea
                className="form-control"
                placeholder="Meta Description"
              ></textarea>
            </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Button text</label>
            <input
              type="text"
              name="Buttontext"
              placeholder="Enter Your Button text"
              value={formData.Buttontext}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Button URL</label>
            <input
              type="URL"
              name="ButtonURL"
              placeholder="Enter Your Button URL"
              value={formData.ButtonURL}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Category select */}
          <div className="mb-3">
            <label>Category</label>
            <select
              className="form-select"
              name="Category"
              value={formData.Category}
              onChange={handleChange}
            >
              <option value="">Development</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select
              className="form-select"
              name="Status"
              value={formData.SubCategory}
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
            Add New Price Plan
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

export default Box11;
