import React, { useState } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openDropdown, setOpenDropdown] = useState("");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleDropdown = (menu) =>
    setOpenDropdown(openDropdown === menu ? "" : menu);

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className={`sidebar bg-dark text-light ${sidebarOpen ? "open" : "closed"}`}>
        <div className="brand text-center py-3 border-bottom border-secondary">
          <img
            src="https://dummyimage.com/120x60/000/fff&text=Dream+Modular"
            alt="Logo"
            className="img-fluid mb-2"
          />
          <h6 className="mb-0">Dream Modular</h6>
        </div>

        <ul className="nav flex-column p-2">
          <li className="nav-item" onClick={() => toggleDropdown("admin")}>
            👤 Admin Manages ▾
            {openDropdown === "admin" && (
              <ul className="dropdown-list">
                <li>Admin List</li>
                <li>Add Admin</li>
              </ul>
            )}
          </li>

          <li className="nav-item" onClick={() => toggleDropdown("users")}>
            🧑‍💻 Users Manages ▾
            {openDropdown === "users" && (
              <ul className="dropdown-list">
                <li>All Users</li>
                <li>Banned Users</li>
              </ul>
            )}
          </li>

          <li className="nav-item" onClick={() => toggleDropdown("blogs")}>
            📰 Blogs ▾
            {openDropdown === "blogs" && (
              <ul className="dropdown-list">
                <li>Add Blog</li>
                <li>Blog Categories</li>
              </ul>
            )}
          </li>

          <li className="nav-item" onClick={() => toggleDropdown("services")}>
            🧰 Services ▾
            {openDropdown === "services" && (
              <ul className="dropdown-list">
                <li>Add Service</li>
                <li>Manage Services</li>
              </ul>
            )}
          </li>

          <li className="nav-item" onClick={() => toggleDropdown("case")}>
            📑 Case Study ▾
            {openDropdown === "case" && (
              <ul className="dropdown-list">
                <li>Add Case Study</li>
                <li>Manage Case Studies</li>
              </ul>
            )}
          </li>

          <li className="nav-item">🖼️ Images Gallery</li>
          <li className="nav-item">🎥 Video Gallery</li>
          <li className="nav-item">💰 Price Plan</li>
          <li className="nav-item">👥 Team Members</li>
          <li className="nav-item">💬 Testimonial</li>
          <li className="nav-item">⚙️ Appearance Settings</li>
          <li className="nav-item">🌐 Languages</li>
        </ul>
      </aside>

      {/* Dashboard Area */}
      <main className="dashboard-main">
        <header className="d-flex justify-content-between align-items-center p-3 bg-white shadow-sm sticky-top">
          <div className="d-flex align-items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="btn btn-outline-dark toggle-btn"
            >
              ☰
            </button>
            <h4 className="fw-bold mb-0">Dashboard</h4>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-dark">viewsite</button>
            <div className="profile bg-dark text-white px-3 py-2 rounded">
              👤 Balraj ▼
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="container-fluid py-3">
  <div className="row g-3">
    {[
      { title: "Total Admin", value: 1, icon: "👤", link: "/box1" },
      { title: "Total Blogs", value: 9, icon: "📝", link: "/box2" },
      { title: "Total Jobs", value: 4, icon: "💼", link: "/box3" },
      { title: "Total Events", value: 4, icon: "🎉", link: "/box4" },
      { title: "Total Events Attendance", value: 0, icon: "🧾", link: "/box5" },
      { title: "Total Donations Cause", value: 5, icon: "💖", link: "/box6" },
      { title: "Total Donated", value: 0, icon: "💰", link: "/box7" },
      { title: "Total Products", value: 21, icon: "🛒", link: "/box8" },
      { title: "Total Products Order", value: 21, icon: "📦", link: "/box9" },
      { title: "Total Services", value: 6, icon: "🛠️", link: "/box10" },
      { title: "Total Price Plan", value: 4, icon: "💳", link: "/box11" },
      { title: "Total Case Study", value: 54, icon: "📚", link: "/box12" },
      { title: "Total Admin (Duplicate)", value: 9, icon: "👥", link: "/box13" },
      { title: "Total Course Enrolls", value: 0, icon: "🎓", link: "/box14" },
      { title: "Total Appointment", value: 12, icon: "📅", link: "/box15" },
      { title: "Total Appointment Booking", value: 0, icon: "🕒", link: "/box16" },
    ].map(({ title, value, icon, link }, i) => (
      <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3">
        <a href={link} className="text-decoration-none text-dark">
          <div className="card stat-card text-center shadow-sm h-100">
            <div className="card-body">
              <div className="stat-icon mb-2" style={{ fontSize: "3rem" }}>{icon}</div>
              <h3 className="fw-bold">{value}</h3>
              <p>{title}</p>
            </div>
          </div>
        </a>
      </div>
    ))}
  </div>
</section>


        {/* Recent Data */}
        <section className="container-fluid mt-4">
          <div className="row g-3">
            {[
              "Recent Product Order",
              "Recent Event Attendance Booking",
              "Recent Donation Logs",
              "Recent Package Order",
            ].map((title, i) => (
              <div key={i} className="col-md-6">
                <div className="card recent-card shadow-sm">
                  <div className="card-header fw-bold">{title}</div>
                  <div className="card-body text-muted">No data available.</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center mt-4 small text-muted py-3">
          © 2025 All Rights Reserved. Dream Modular Furnitures. Made with ❤️ by
          Digitron Softwares.
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;


