import React from "react";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg py-3">
        <div className="container">

          {/* Brand */}
          <a className="navbar-brand fs-3 fw-bold text-warning" href="#">
            ✨ MyUI
          </a>

          {/* Toggle Button */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-3 text-center">

              <li className="nav-item">
                <a className="nav-link fw-semibold text-white" href="#">
                  Home
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link fw-semibold text-white" href="#">
                  About
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link fw-semibold text-white" href="#">
                  Services
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link fw-semibold text-white" href="#">
                  Contact
                </a>
              </li>

              {/* Call to Action Button */}
              <li className="nav-item">
                <button className="btn btn-warning rounded-pill px-4 fw-bold">
                  Login
                </button>
              </li>

            </ul>
          </div>

        </div>
      </nav>

      {/* Content */}
      <div className="container text-center mt-5">
        <h2 className="fw-bold">NAVIGATION BAR</h2>
        <p className="text-muted">
          welcome to navigation bar example using bootstrap 5 in react js
        </p>
        </div>
    </>
  );
}

export default App;
