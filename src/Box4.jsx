import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box4 = () => {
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
        <h2 className="fw-bold">New Events Post</h2>
        <span className="text-secondary">Home / New Events Post</span>
      </div>

      <div className="bg-light p-4 rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">Add New Events Post</h5>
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

          {/* Category select */}
          <div className="mb-3">
            <label>Category</label>
            <select
              className="form-select"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Salary */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Salary</label>
            <input
              type="text"
              name="Salary"
              placeholder="Enter Your Salary"
              value={formData.Salary}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Time */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Time</label>
            <input
              type="text"
              name="Time"
              placeholder="Enter Your Time"
              value={formData.Time}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Cost */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Cost</label>
            <input
              type="text"
              name="Cost"
              placeholder="Enter Your Cost"
              value={formData.Cost}
              onChange={handleChange}
              className="form-control"
              required
            />
            <p>Enter zero (0) to make this event free of cost</p>
          </div>

          {/* Available Tickets */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Available Tickets</label>
            <input
              type="text"
              name="availableTickets"
              placeholder="Enter Your Available Tickets"
              value={formData.availableTickets}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Organizer */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Organizer</label>
            <input
              type="text"
              name="Organizer"
              placeholder="Organizer"
              value={formData.Organizer}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Organizer Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Organizer Email</label>
            <input
              type="text"
              name="OrganizerEmail"
              placeholder="Organizer Email"
              value={formData.OrganizerEmail}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Read-only fields */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Organizer Phone</label>
            <input
              type="text"
              value={formData.JobOrganizerPhone}
              className="form-control bg-light"
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Organizer Website</label>
            <input
              type="text"
              value={formData.JobOrganizerWebsite}
              className="form-control bg-light"
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Venue Location</label>
            <input
              type="text"
              value={formData.venueLocation}
              className="form-control bg-light"
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Venue Phone</label>
            <input
              type="text"
              value={formData.VenuePhone}
              className="form-control bg-light"
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Meta</label>
            <input
              type="text"
              value={formData.Meta}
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
              <small className="text-muted">Recommended image size 200x200</small>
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

export default Box4;
