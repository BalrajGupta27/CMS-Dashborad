import React from "react";
import "./Box5.css"; // import CSS file
import 'bootstrap/dist/css/bootstrap.min.css';

const Box16 = () => {
  return (
    <div className="mainpage">

      <div className="rectangle1">
        <button className="cross">
          <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#1f1f1f">
            <path d="m252.85-230.85-22-22L458-480 230.85-707.15l22-22L480-502l227.15-227.15 22 22L502-480l227.15 227.15-22 22L480-458 252.85-230.85Z"/>
          </svg>
        </button>

        <div className="rectangle1-buttons">
          <button className="arrowcross">
            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#1f1f1f">
              <path d="M480-107.69 340.85-246.85l22.46-22.46L464.62-168v-296.62H168l98.62 99.39-22.47 21.69L107.69-480l137.46-137.46L267.62-595 168-495.38h296.62V-792L366-693.38l-22.46-22.47L480-852.31l136.46 136.46L594-693.38 495.38-792v296.62H792l-98.62-99.39 22.47-21.69L852.31-480 715.85-343.54 693.38-366 792-464.62H495.38V-168l101.31-101.31 22.46 22.46L480-107.69Z"/>
            </svg>
          </button>
          <a href="https://dreammodularfurnitures.com/">
            <button className="viewbtn">viewsite</button>
          </a>
        </div>
      </div>

      <div className="divider"></div>

      <div className="rectangle2">
        <div className="rectangle2-header">
          <h5>All Appointment Bookings</h5>
          <p>Home / All Appointment Bookings</p>
        </div>

        <div className="user-dropdown-container">
          <div className="dropdown">
            <button className="btn btn-dark dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#FFFFFF">
                <path d="M480-464.62q-49.5 0-84.75-35.25T360-584.62v-110q0-18.91 13.01-32.14Q386.03-740 404.62-740q11.92 0 21.57 5.46 9.66 5.46 16.12 14.62 6.46-9.16 16.11-14.62Q468.08-740 480-740q11.92 0 21.58 5.46 9.65 5.46 16.11 14.62 6.46-9.16 16.12-14.62Q543.46-740 555-740q19.23 0 32.12 13.24Q600-713.53 600-694.62v110q0 49.5-35.25 84.75T480-464.62Zm-.08-33.84q36 0 61.12-25.06 25.11-25.06 25.11-61.1v-106.15h-172.3v106.15q0 36.04 25.03 61.1 25.03 25.06 61.04 25.06ZM200-175.38v-60.52q0-25.89 14.91-46.98 14.91-21.09 39.45-32.86 58.41-26.49 114.44-39.99 56.04-13.5 111.18-13.5 55.15 0 111.12 13.58 55.98 13.57 114.11 40.14 25.09 11.64 39.94 32.68Q760-261.79 760-235.9v60.52H200Zm33.85-33.85h492.3v-26.67q0-14.59-9.7-27.89-9.71-13.31-26.65-22.21-52.47-25.56-104.35-37.47-51.89-11.91-105.45-11.91t-105.86 11.91Q321.85-311.56 270.05-286q-16.95 8.9-26.58 22.21-9.62 13.3-9.62 27.89v26.67Zm246.15 0Zm0-481.54Z"/>
              </svg>
              Balraj
            </button>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Edit Problem</a></li>
              <li><a className="dropdown-item" href="#">Password Change</a></li>
              <li><a className="dropdown-item" href="#">Logout</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mainrectangle">
        <h4 className="attendance-title">All Appointment Bookings</h4>

        <div className="bulk-action-container">
          <div className="dropdown">
            <button className="btn bg-light text-black bulk-action-btn" type="button" data-bs-toggle="dropdown">
              Bulk Action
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

        <div className="entries-search-container">
          <div className="entries-dropdown">
            <p>Show</p>
            <div className="dropdown">
              <button className="btn bg-light text-black" type="button" data-bs-toggle="dropdown">
                10
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                  <path d="M480-253.85 626.15-400l-42.77-42.77L480-339.38 376.62-442.77 333.85-400 480-253.85ZM376.62-517.23 480-620.62l103.38 103.39L626.15-560 480-706.15 333.85-560l42.77 42.77ZM212.31-140Q182-140 161-161q-21-21-21-51.31v-535.38Q140-778 161-799q21-21 51.31-21h535.38Q778-820 799-799q21 21 21 51.31v535.38Q820-182 799-161q-21 21-51.31 21H212.31Z"/>
                </svg>
              </button>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">10</a></li>
                <li><a className="dropdown-item" href="#">25</a></li>
                <li><a className="dropdown-item" href="#">50</a></li>
                <li><a className="dropdown-item" href="#">100</a></li>
              </ul>
            </div>
            <p>entries</p>
          </div>
          <input className="search-input" type="text" placeholder="Search" />
        </div>

        <table className="table attendance-table">
          <thead>
            <tr className="table-info">
              <th scope="col">#</th>
              <th scope="col">Order ID</th>
              <th scope="col">Appointment Title</th>
              <th scope="col">Price</th>
              <th scope="col"> Booking Time</th>
              <th scope="col">Payment Gateway</th>
              <th scope="col">Payment Status</th>
              <th scope="col">Status</th>
              <th scope="col">Date</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
        </table>

        <h6 className="no-data-text">No data available in table</h6>
        <hr />
        <div className="pagination-container">
          <p>Showing 0 to 0 of 0 entries</p>
          <div className="pagination-buttons">
            <button className="page-btn">Previous</button>
            <button className="page-btn">Next</button>
          </div>
        </div>
      </div>

      <div className="lastrectangle">
        <p>© 2025 All Right Reserved.</p>
        <p>Dream Modular Furnitures.</p>
        <p>Made With ❤️ By Digitron Softwares.</p>
      </div>
    </div>
  );
};

export default Box16;
