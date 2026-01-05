import React from "react";
import { useNavigate, Link } from "react-router-dom";

function SupervisorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div
      className="container-fluid p-0"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <div className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            className="me-2"
          >
            <circle cx="6" cy="6" r="2" fill="#0d6efd" />
            <circle cx="18" cy="6" r="2" fill="#0d6efd" />
            <circle cx="6" cy="18" r="2" fill="#0d6efd" />
            <circle cx="18" cy="18" r="2" fill="#0d6efd" />
            <line
              x1="6"
              y1="6"
              x2="18"
              y2="6"
              stroke="#0d6efd"
              strokeWidth="1.5"
            />
            <line
              x1="6"
              y1="18"
              x2="18"
              y2="18"
              stroke="#0d6efd"
              strokeWidth="1.5"
            />
            <line
              x1="6"
              y1="6"
              x2="6"
              y2="18"
              stroke="#0d6efd"
              strokeWidth="1.5"
            />
            <line
              x1="18"
              y1="6"
              x2="18"
              y2="18"
              stroke="#0d6efd"
              strokeWidth="1.5"
            />
          </svg>
          <span className="fw-bold fs-5">FYPMS</span>
        </div>

        <div className="d-flex align-items-center">
          <div className="text-end me-3">
            <div className="fw-bold">Supervisor User</div>
            <small className="text-secondary">supervisor@fypms.edu</small>
          </div>
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
          >
            <span className="fw-bold">SU</span>
          </div>
        </div>
      </div>

      <div className="row g-0" style={{ minHeight: "calc(100vh - 73px)" }}>
        <div className="col-md-3 bg-white border-end position-relative">
          <div className="p-3 border-bottom fw-bold">FYPMS</div>

          <div className="p-2" style={{ paddingBottom: "60px" }}>
            <Link to="/supervisor-dashboard" className="text-decoration-none">
              <div className="p-2 mb-2 bg-primary text-white rounded">
                Dashboard
              </div>
            </Link>

            <Link to="/track-groups" className="text-decoration-none">
              <div className="p-2 mb-2 text-secondary">Track Groups</div>
            </Link>

            <div className="p-2 mb-2 text-secondary">Progress Check</div>
          </div>

          <div className="position-absolute bottom-0 w-100 border-top p-2">
            <div
              className="p-2 text-danger"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </div>
          </div>
        </div>

        <div className="col-md-9 p-4">
          <h2 className="fw-bold mb-4">Dashboard</h2>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="fw-bold">Group A - AI Chatbot</h5>
                  <small className="text-secondary">FYP-G001</small>
                  <div className="progress my-3" style={{ height: "8px" }}>
                    <div
                      className="progress-bar bg-primary"
                      style={{ width: "65%" }}
                    />
                  </div>
                  <button className="btn btn-outline-secondary w-100">
                    View Details
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="fw-bold">Group B - IoT Weather</h5>
                  <small className="text-secondary">FYP-G002</small>
                  <div className="progress my-3" style={{ height: "8px" }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: "100%" }}
                    />
                  </div>
                  <button className="btn btn-outline-secondary w-100">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SupervisorDashboard;
