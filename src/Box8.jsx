import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Box8 = () => {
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

          <div className="mb-3">
            <label className="form-label fw-semibold">Badge</label>
            <input
              type="text"
              name="Badge"
              placeholder="Enter Your Badge"
              value={formData.Badge}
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
              <option value="">Select Category</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Sub Category</label>
            <select
              className="form-select"
              name="Sub Category"
              value={formData.SubCategory}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Time */}
          <div className="mb-3">
            <label className="form-label fw-semibold">RegularPrice</label>
            <input
              type="text"
              name="RegularPrice"
              placeholder="Enter Your RegularPrice"
              value={formData.RegularPrice}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Cost */}
          <div className="mb-3">
            <label className="form-label fw-semibold">SalePrice</label>
            <input
              type="text"
              name="SalePrice"
              placeholder="Enter Your SalePrice"
              value={formData.SalePrice}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Available Tickets */}
          <div className="mb-3">
            <label className="form-label fw-semibold">SKU</label>
            <input
              type="text"
              name="SKU"
              placeholder="Enter Your SKU"
              value={formData.SKU}
              onChange={handleChange}
              className="form-control"
              required
            />
            <p>In Stock</p>
          </div>

          {/* Organizer */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Attribute</label>
            <input
              type="text"
              name="Attribute"
              placeholder="Attribute"
              value={formData.Attribute}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
              <label>Value</label>
              <textarea
                className="form-control"
                placeholder="Value"
              ></textarea>
            </div>

          {/* Organizer Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Meta Tags</label>
            <input
              type="text"
              name="MetaTags"
              placeholder="Meta Tags"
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

            <div className="bulk-action-container">
          <div className="dropdown">
            <button style={{width:"200px"}} className="btn bg-light text-black bulk-action-btn" type="button" data-bs-toggle="dropdown">
             Products Varient
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                <path d="M480-357.85 253.85-584 296-626.15l184 184 184-184L706.15-584 480-357.85Z"/>
              </svg>
            </button>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Bulk Action</a></li>
              <li><a className="dropdown-item" href="#">Delete</a></li>
            </ul>
          </div>
          <button className="apply-btn">Apply</button>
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

          <div className="mb-3">
            <label className="form-label fw-semibold">Tax Percentage</label>
            <input
              type="text"
              name="TaxPercentage"
              placeholder="Tax Percentage"
              value={formData.TaxPercentage}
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

export default Box8;
