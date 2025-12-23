import React, { useState } from "react";
import "./Box2.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const Box2 = () => {
  const [languages, setLanguages] = useState("");
  const [categories, setCategories] = useState("");

  return (
    <div className="container-fluid new-blog-post p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="page-title">New Blogs Post</h2>
        <div>
          <button className="btn btn-dark me-2">View Site</button>
          <div className="dropdown d-inline">
            <button
              className="btn btn-dark dropdown-toggle"
              type="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Balraj
            </button>
            <ul className="dropdown-menu" aria-labelledby="userDropdown">
              <li><a className="dropdown-item" href="#">Profile</a></li>
              <li><a className="dropdown-item" href="#">Logout</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column */}
        <div className="col-lg-8">
          <div className="card p-3 shadow-sm animated-card">
            <h5>Add New Blog Post</h5>
            <div className="mb-3">
              <label>Languages</label>
              <select
                className="form-select"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
              >
                <option value="">Select Languages</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Title</label>
              <input className="form-control" placeholder="Title" />
            </div>
            <div className="mb-3">
              <label>Content</label>
              <textarea
                className="form-control content-textarea"
                placeholder="Type here..."
              ></textarea>
            </div>
            <div className="mb-3">
              <label>Meta Tags</label>
              <input className="form-control" placeholder="Meta Tags" />
            </div>
            <div className="mb-3">
              <label>Meta Description</label>
              <textarea
                className="form-control"
                placeholder="Meta Description"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-lg-4">
          <div className="card p-3 shadow-sm animated-card">
            <div className="mb-3">
              <label>Slug</label>
              <input className="form-control" placeholder="Slug" />
            </div>
            <div className="mb-3">
              <label>Excerpt</label>
              <textarea className="form-control" placeholder="Excerpt"></textarea>
            </div>
            <div className="mb-3">
              <label>Category</label>
              <select
                className="form-select"
                value={categories}
                onChange={(e) => setCategories(e.target.value)}
              >
                <option value="">Select Category</option>
                <option value="Furniture">Furniture</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Tags</label>
              <input className="form-control" placeholder="Tags" />
            </div>
            <div className="mb-3">
              <label>Author Name</label>
              <input className="form-control" placeholder="Author Name" />
            </div>
            <div className="mb-3">
              <label>Video URL</label>
              <input className="form-control" placeholder="Video URL" />
            </div>
            <div className="mb-3">
              <label>Status</label>
              <select className="form-select">
                <option>Status</option>
                <option>Draft</option>
                <option>Published</option>
              </select>
            </div>
            <div className="mb-3">
              <button className="btn btn-info w-100 mb-2">Upload Image</button>
              <small>Recommended image size 1920x1280</small>
            </div>
            <button className="btn btn-primary w-100">Add New Post</button>
          </div>
        </div>
      </div>

      <footer className="text-center mt-5 mb-2">
        © 2025 All Right Reserved. Dream Modular Furnitures. Made With ❤️ By Digitron Softwares.
      </footer>
    </div>
  );
};

export default Box2;
