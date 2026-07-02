import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/auth";
import "../css/Register.css";
import BrandMark from "../components/BrandMark";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const response = await registerUser(
        form.name,
        form.email,
        form.password
      );

      if (response.success) {
        alert("Registration Successful");

        navigate("/");
      } else {
        alert(response.message);
      }
    } catch (error) {
  console.log("Status:", error.response?.status);
  console.log("Response:", error.response?.data);
  console.log(error);

  alert(JSON.stringify(error.response?.data || error.message));
}

    setLoading(false);
  };

  return (
    <div className="auth-page">
      {/* Left visual panel */}
      <div className="auth-visual d-none d-lg-flex">
        <div className="auth-visual-pattern" aria-hidden="true"></div>

        <svg className="auth-visual-network" viewBox="0 0 400 400" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="1">
            <line x1="60" y1="80" x2="180" y2="150" />
            <line x1="180" y1="150" x2="320" y2="90" />
            <line x1="180" y1="150" x2="140" y2="280" />
            <line x1="140" y1="280" x2="300" y2="320" />
            <line x1="320" y1="90" x2="300" y2="320" />
          </g>
          <g fill="#fff">
            <circle cx="60" cy="80" r="5" />
            <circle cx="180" cy="150" r="7" />
            <circle cx="320" cy="90" r="5" />
            <circle cx="140" cy="280" r="5" />
            <circle cx="300" cy="320" r="6" />
          </g>
        </svg>

        <div className="auth-visual-content">
          <div className="auth-visual-top">
            <BrandMark size={40} />
            <span className="auth-visual-brand">AI Project Manager</span>
          </div>

          <div className="auth-visual-mid">
            <h1>Start planning with AI from day one.</h1>
            <p>
              Create your free account and turn any idea into a structured
              project plan — modules, timeline and team size included.
            </p>
          </div>

          <div className="auth-visual-features">
            <div className="auth-feature-chip">
              <i className="bi bi-rocket-takeoff"></i>
              <span>Get a working plan in minutes</span>
            </div>
            <div className="auth-feature-chip">
              <i className="bi bi-layout-text-window"></i>
              <span>Modules, roles & timeline auto-generated</span>
            </div>
            <div className="auth-feature-chip">
              <i className="bi bi-shield-check"></i>
              <span>Your data stays private to your workspace</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-accent"></div>

          <div className="auth-card-logo d-lg-none">
            <BrandMark size={40} />
          </div>

          <div className="auth-card-header">
            <h2>Create Account</h2>
            <p className="auth-subtitle">Sign up to start planning with AI</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="mb-3">
              <label className="form-label">Full Name</label>

              <div className="input-icon-wrap">
                <i className="bi bi-person input-icon"></i>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>

              <div className="input-icon-wrap">
                <i className="bi bi-envelope input-icon"></i>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>

              <div className="input-icon-wrap">
                <i className="bi bi-lock input-icon"></i>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Create password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm Password</label>

              <div className="input-icon-wrap">
                <i className="bi bi-shield-lock input-icon"></i>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-auth-submit w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  <span>Registering...</span>
                </>
              ) : (
                <>
                  <span>Register</span>
                  <i className="bi bi-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;