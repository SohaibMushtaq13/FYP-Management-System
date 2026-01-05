import React from "react";
import { useNavigate, Link } from "react-router-dom";

function TrackGroups() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="container-fluid p-0" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <div className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
        <div className="fw-bold fs-5">FYPMS</div>

        <div className="d-flex align-items-center">
          <div className="text-end me-3">
            <div className="fw-bold">Supervisor User</div>
            <small className="text-secondary">supervisor@fypms.edu</small>
          </div>
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
          >
            SU
          </div>
        </div>
      </div>

      <div className="row g-0" style={{ minHeight: "calc(100vh - 73px)" }}>
        <div className="col-md-3 bg-white border-end position-relative">
          <div className="p-3 border-bottom fw-bold">FYPMS</div>

          <div className="p-2" style={{ paddingBottom: "60px" }}>
            <Link to="/supervisor-dashboard" className="text-decoration-none">
              <div className="p-2 mb-2 text-secondary">Dashboard</div>
            </Link>

            <div className="p-2 mb-2 bg-primary text-white rounded">Track Groups</div>

            <div className="p-2 mb-2 text-secondary">Progress Check</div>
          </div>

          <div className="position-absolute bottom-0 w-100 border-top p-2">
            <div className="p-2 text-danger" style={{ cursor: "pointer" }} onClick={handleLogout}>
              Logout
            </div>
          </div>
        </div>

        <div className="col-md-9 p-4">
          <h2 className="fw-bold mb-4 text-center">My Groups</h2>

          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="p-3">Group Name</th>
                    <th className="p-3">Project Title</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Next Deadline</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 fw-bold">Group Alpha</td>
                    <td className="p-3">AI Chatbot</td>
                    <td className="p-3">
                      <span className="badge bg-warning text-dark">Dev Phase</span>
                    </td>
                    <td className="p-3">Oct 20, 2023</td>
                    <td className="p-3">
                      <a href="#" className="text-primary text-decoration-none">Manage</a>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 fw-bold">Group Beta</td>
                    <td className="p-3">Blockchain Voting</td>
                    <td className="p-3">
                      <span className="badge bg-success">Testing</span>
                    </td>
                    <td className="p-3">Nov 01, 2023</td>
                    <td className="p-3">
                      <a href="#" className="text-primary text-decoration-none">Manage</a>
                    </td>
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

export default TrackGroups;
