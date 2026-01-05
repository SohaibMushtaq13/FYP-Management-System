import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import webImage from "../../assets/web.JPG";

function Login() {
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "coordinator") navigate("/coordinator-dashboard");
    else if (role === "supervisor") navigate("/supervisor-dashboard");
    else navigate("/dashboard");
  };

  return (
    <div className="container-fluid min-vh-100 p-0">
      <div className="row min-vh-100 g-0">
        <div
          className="col-lg-6 d-flex align-items-center position-relative p-0"
          style={{ overflow: "hidden" }}
        >
          <img
            src={webImage}
            alt="Background"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.55)",
            }}
          />

          <div className="position-relative p-5 text-white">
            <h1 className="fw-bold">FYPMS</h1>
            <h2 className="fw-bold fs-4">
              Manage your academic journey.
            </h2>
            <p className="opacity-75">
              A centralized platform for Final Year Project collaboration.
            </p>
          </div>
        </div>

        <div className="col-lg-6 bg-white d-flex align-items-center justify-content-center p-5">
          <div style={{ maxWidth: 390, width: "100%" }}>
            <div className="d-flex mb-4 border rounded bg-light">
              {["student", "coordinator", "supervisor"].map((r) => (
                <button
                  key={r}
                  className={`btn flex-fill ${
                    role === r ? "btn-primary text-white" : "btn-light text-secondary"
                  }`}
                  style={{ borderRadius: 0 }}
                  onClick={() => setRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            <h3 className="fw-bold mb-1">
              Welcome back, {role.charAt(0).toUpperCase() + role.slice(1)}!
            </h3>
            <p className="text-secondary small mb-4">
              Enter your credentials to continue.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="name@university.edu" />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" placeholder="••••••••" />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Log In
              </button>
            </form>

            <div className="text-center mt-3">
              <small className="text-secondary">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-primary text-decoration-none">
                  Sign Up
                </Link>
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
