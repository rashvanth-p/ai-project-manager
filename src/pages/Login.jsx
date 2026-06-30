import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/auth";
import "../css/Login.css";
import BrandMark from "../components/BrandMark";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await loginUser(
        form.email,
        form.password
      );

      if (response.success) {
        localStorage.setItem(
          "token",
          response.access_token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );

        alert("Login Successful");

        navigate("/dashboard");
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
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
            <h1>Plan smarter projects with AI on your side.</h1>
            <p>
              Turn a short brief into a complete delivery plan — modules,
              timeline, team size and tech stack — in seconds.
            </p>
          </div>

          <div className="auth-visual-features">
            <div className="auth-feature-chip">
              <i className="bi bi-diagram-3"></i>
              <span>AI-generated project roadmaps</span>
            </div>
            <div className="auth-feature-chip">
              <i className="bi bi-people"></i>
              <span>Smart team size estimation</span>
            </div>
            <div className="auth-feature-chip">
              <i className="bi bi-stack"></i>
              <span>Instant tech stack suggestions</span>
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
            <h2>Login</h2>
            <p className="auth-subtitle">Sign in to continue to your AI workspace</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="mb-3">
              <label>Email</label>

              <div className="input-icon-wrap">
                <i className="bi bi-envelope input-icon"></i>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label>Password</label>

              <div className="input-icon-wrap">
                <i className="bi bi-lock input-icon"></i>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button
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
                  <span>Logging in...</span>
                </>
              ) : (
                <>
                  <span>Login</span>
                  <i className="bi bi-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?
            <Link to="/register" className="ms-2">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;