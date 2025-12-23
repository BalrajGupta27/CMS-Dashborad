import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

const Box15 = () => {
  return (
    <div className="container-fluid p-4">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Total Appointment</h2>
        <button className="btn btn-dark">All Blogs</button>
      </div>

      <div className="mb-2 text-secondary">
        Home / <span className="text-dark fw-semibold">Total Appointment</span>
      </div>

      {/* Main Form Card */}
      <div className="card shadow-sm p-4">
        <h4 className="mb-4">Add Appointment</h4>

        {/* Tabs */}
        <ul className="nav nav-tabs mb-3" id="langTabs" role="tablist">
          {["English (USA)", "Türkçe", "Spanish", "Español"].map((lang, idx) => (
            <li className="nav-item" key={idx} role="presentation">
              <button
                className={`nav-link ${idx === 0 ? "active" : ""}`}
                id={`tab-${idx}`}
                data-bs-toggle="tab"
                data-bs-target={`#content-${idx}`}
                type="button"
                role="tab"
              >
                {lang}
              </button>
            </li>
          ))}
        </ul>

        {/* Form Fields */}
        <div className="tab-content" id="langTabsContent">
          <div
            className="tab-pane fade show active"
            id="content-0"
            role="tabpanel"
          >
            <div className="row mb-3">
              <div className="col-12 mb-3">
                <label className="form-label">Title</label>
                <input type="text" className="form-control" placeholder="Title" />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Slug</label>
                <input type="text" className="form-control" placeholder="Slug" />
              </div>

              {/* Editor Placeholder */}
              <div className="col-12 mb-4">
                <label className="form-label">Content</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Type here..."
                ></textarea>
              </div>

              {/* Meta Section */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Meta Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Meta Title"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">OG Meta Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Og Meta Title"
                />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Meta Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Meta Description"
                ></textarea>
              </div>

              {/* Extra Fields */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Maximum Student</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Maximum Student"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Price</label>
                <input type="number" className="form-control" placeholder="Price" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Sale Price</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Sale Price"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">External URL</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="External URL"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Duration"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Minutes</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Minutes"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-end gap-3 mt-4">
              <button className="btn btn-secondary px-4">Cancel</button>
              <button className="btn btn-primary px-4">Save Post</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Box15;
