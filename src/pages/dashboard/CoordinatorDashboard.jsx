import React from "react";
import { useNavigate } from "react-router-dom";

function CoordinatorDashboard() {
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
          <div
            className="bg-primary d-flex align-items-center justify-content-center me-2"
            style={{ width: 32, height: 32, borderRadius: 4 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <circle cx="6" cy="6" r="1.5" />
              <circle cx="18" cy="6" r="1.5" />
              <circle cx="6" cy="18" r="1.5" />
              <circle cx="18" cy="18" r="1.5" />
              <line x1="6" y1="6" x2="18" y2="6" stroke="white" />
              <line x1="6" y1="18" x2="18" y2="18" stroke="white" />
              <line x1="6" y1="6" x2="6" y2="18" stroke="white" />
              <line x1="18" y1="6" x2="18" y2="18" stroke="white" />
            </svg>
          </div>
          <span className="fw-bold fs-5">FYPMS</span>
          <span className="fw-bold fs-5 ms-4">Dashboard</span>
        </div>

        <div className="d-flex align-items-center">
          <div className="text-end me-3">
            <div className="fw-bold">Coordinator User</div>
            <small className="text-secondary">coordinator@fypms.edu</small>
          </div>
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 40, height: 40 }}
          >
            <span className="fw-bold">CO</span>
          </div>
        </div>
      </div>

      <div className="row g-0" style={{ minHeight: "calc(100vh - 73px)" }}>
        <div className="col-md-3 bg-white border-end position-relative">
          <div className="p-3 border-bottom fw-bold">FYPMS</div>

          <div className="p-2">
            <div className="p-2 mb-2 bg-primary text-white rounded">
              Dashboard
            </div>
            <div className="p-2 mb-2 text-secondary">Review Ideas</div>
            <div className="p-2 mb-2 text-secondary">Assign Tasks</div>
            <div className="p-2 mb-2 text-secondary">Announcements</div>
            <div className="p-2 mb-2 text-secondary">Plagiarism Check</div>
            <div className="p-2 mb-2 text-secondary">Manage Groups</div>
            <div className="p-2 mb-2 text-secondary">Marks / Feedback</div>
          </div>

          <div className="position-absolute bottom-0 start-0 w-100 border-top p-2 bg-white">
            <div
              className="text-danger p-2"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </div>
          </div>
        </div>

        <div className="col-md-9 p-4">
          <h2 className="fw-bold mb-4">Dashboard</h2>

          <div className="row g-3 mb-4">
            {[
              { label: "Pending Proposals", value: 12 },
              { label: "Active Projects", value: 85 },
              { label: "Students Enrolled", value: 240 },
              { label: "Unassigned Groups", value: 8, danger: true },
            ].map((item, i) => (
              <div className="col-md-3" key={i}>
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-3">
                    <div className="text-secondary small">{item.label}</div>
                    <div
                      className={`fw-bold fs-4 ${
                        item.danger ? "text-danger" : ""
                      }`}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Recent Activities</h5>
              <table className="table table-borderless mb-0">
                <tbody>
                  <tr className="border-top">
                    <td className="py-3">Submitted Proposal: AI Chatbot</td>
                    <td className="py-3">Group Alpha</td>
                    <td className="py-3 text-secondary">10 mins ago</td>
                  </tr>
                  <tr className="border-top">
                    <td className="py-3">Uploaded Final Report</td>
                    <td className="py-3">Group Delta</td>
                    <td className="py-3 text-secondary">1 hour ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoordinatorDashboard;
