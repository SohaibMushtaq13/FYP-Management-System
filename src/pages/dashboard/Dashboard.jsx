import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid p-0"
      style={{ minHeight: "100vh", backgroundColor: "#f5f6f8" }}
    >
      <div className="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-4">
          <div className="d-flex align-items-center gap-2 fw-bold">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="6" cy="6" r="2" fill="#0d6efd" />
              <circle cx="18" cy="6" r="2" fill="#0d6efd" />
              <circle cx="6" cy="18" r="2" fill="#0d6efd" />
              <circle cx="18" cy="18" r="2" fill="#0d6efd" />
              <line x1="6" y1="6" x2="18" y2="6" stroke="#0d6efd" />
              <line x1="6" y1="18" x2="18" y2="18" stroke="#0d6efd" />
              <line x1="6" y1="6" x2="6" y2="18" stroke="#0d6efd" />
              <line x1="18" y1="6" x2="18" y2="18" stroke="#0d6efd" />
            </svg>
            <span className="fs-5">FYPMS</span>
          </div>
          <span className="fw-bold fs-5">Dashboard</span>
        </div>

        <div className="d-flex align-items-center">
          <div className="text-end me-3">
            <div className="fw-bold">Student User</div>
            <small className="text-muted">student@fypms.edu</small>
          </div>
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 40, height: 40 }}
          >
            ST
          </div>
        </div>
      </div>

      <div className="row g-0" style={{ minHeight: "calc(100vh - 72px)" }}>
        <div className="col-md-3 bg-white border-end position-relative px-2 pt-3">
          <div className="d-flex align-items-center gap-2 px-3 py-2 mb-2 rounded bg-primary text-white">
            Dashboard
          </div>

          {[
            "My Group",
            "Group Progress View",
            "Week Progress Track",
            "Submit Idea",
            "Tasks",
            "Documents",
            "Alerts",
          ].map((item, i) => (
            <div key={i} className="px-3 py-2 text-secondary">
              {item}
            </div>
          ))}

          <div
            className="position-absolute bottom-0 w-100 border-top px-3 py-2 text-danger"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Logout
          </div>
        </div>

        <div className="col-md-6 p-4">
          <div
            className="card border-0 mb-4 text-white"
            style={{ background: "linear-gradient(90deg,#2f6ce5,#6f42c1)" }}
          >
            <div className="card-body p-4">
              <h5 className="fw-bold">AI-Powered Performance Predictor</h5>
              <p>Supervisor: Dr. Alan Turing</p>
              <div className="d-flex align-items-center">
                <div
                  className="progress flex-grow-1 me-3"
                  style={{ height: 6 }}
                >
                  <div
                    className="progress-bar bg-white"
                    style={{ width: "75%" }}
                  />
                </div>
                <strong>75%</strong>
              </div>
            </div>
          </div>

          <h6 className="fw-bold mb-3">Pending Tasks</h6>

          <div className="card border-0 shadow-sm mb-3">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-bold">Final Report Draft</div>
                <small className="text-muted">Tomorrow, 11:59 PM</small>
              </div>
              <span className="badge bg-warning text-dark">High</span>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-bold">Submit Source Code</div>
                <small className="text-muted">Oct 30</small>
              </div>
              <span className="badge bg-primary">Medium</span>
            </div>
          </div>
        </div>

        <div className="col-md-3 bg-white border-start p-4">
          <h6 className="fw-bold mb-3">Notifications</h6>

          <div className="mb-3">
            <div className="fw-bold small">New comment from Supervisor</div>
            <small className="text-muted">2 hours ago</small>
          </div>

          <div>
            <div className="fw-bold small">Proposal Approved</div>
            <small className="text-muted">1 day ago</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
