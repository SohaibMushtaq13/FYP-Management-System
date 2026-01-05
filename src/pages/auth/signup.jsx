import React from "react";
import { Link, useNavigate } from "react-router-dom";
import webImage from "../../assets/web.JPG";

function SignUp() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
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
            <h2 className="fw-bold fs-4">Manage your academic journey.</h2>
            <p className="opacity-75">
              A centralized platform for Final Year Project collaboration.
            </p>
          </div>
        </div>

        <div className="col-lg-6 bg-white d-flex align-items-center justify-content-center p-5">
          <div style={{ maxWidth: 390, width: "100%" }}>
            <h2 className="text-center fw-bold mb-2">Create Student Account</h2>
            <p className="text-center text-secondary small mb-4">
              Fill in the details to get started.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Roll Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="2021-CS-101"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@university.edu"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Sign Up
              </button>
            </form>

            <div className="text-center mt-3">
              <small className="text-secondary">
                Already have an account?{" "}
                <Link to="/" className="text-primary text-decoration-none">
                  Log In
                </Link>
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
