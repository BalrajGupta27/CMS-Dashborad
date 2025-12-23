import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box12 = () => {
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
        <h2 className="fw-bold">New Case Study</h2>
        <span className="text-secondary">Home / New Case Study</span>
      </div>

      <div className="bg-light p-4 rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">New Case Study</h5>
          <button className="btn btn-dark">All Case Study</button>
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

          <div className="mb-3">
            <label className="form-label fw-semibold">Clients</label>
            <input
              type="text"
              name="Clients"
              placeholder="Enter Your Clients"
              value={formData.Clients}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Duration</label>
            <input
              type="text"
              name="Duration"
              placeholder="Enter Your Duration"
              value={formData.Duration}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Budget</label>
            <input
              type="text"
              name="Budget"
              placeholder="Enter Your Budget"
              value={formData.Budget}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
              <label>Expect</label>
              <textarea
                className="form-control"
                placeholder="Expect"
              ></textarea>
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
              <option value="">select</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>


          <div className="mb-3">
            <label className="form-label fw-semibold">Meta Tags</label>
            <input
              type="text"
              name="MetaTags"
              placeholder="Enter Your Meta Tags"
              value={formData.MetaTags}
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

export default Box12;
