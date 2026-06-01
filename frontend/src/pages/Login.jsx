import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../components/Toast";

function Login() {
  const navigate_to_dashboard = () => (window.location.href = "/dashboard");
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/farmers/login", formData);
      localStorage.setItem("token", response.data.token);
      toast.success("Welcome back! Redirecting to dashboard…", "Login Successful");
      setTimeout(() => (window.location.href = "/dashboard"), 1000);
    } catch (error) {
      console.log(error);
      toast.error("Invalid email or password. Please try again.", "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-bg" />

      {/* Animated BG shapes */}
      <div className="auth-page">
        <div className="auth-bg-shape auth-bg-shape-1" />
        <div className="auth-bg-shape auth-bg-shape-2" />
        <div className="auth-bg-shape auth-bg-shape-3" />

        <div className="auth-card">
          {/* Logo */}
          <div className="auth-logo">
            <div className="auth-logo-icon">🌱</div>
            <div>
              <div className="auth-logo-text">AgriManage</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Farm Management Platform</div>
            </div>
          </div>

          <h1 className="auth-title">Welcome back 👋</h1>
          <p className="auth-subtitle">Sign in to manage your farms and track your agriculture</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ animationDelay: '0.1s' }}>
              <label className="form-label">📧 Email Address</label>
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group" style={{ animationDelay: '0.2s' }}>
              <label className="form-label">🔒 Password</label>
              <input
                className="form-input"
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary btn-full mt-24 ${loading ? 'btn-loading' : ''}`}
              disabled={loading}
              style={{ animationDelay: '0.3s' }}
            >
              {loading ? (
                <><span className="btn-spinner" /> Signing in…</>
              ) : (
                <><span>🚀</span> Sign In</>
              )}
            </button>
          </form>

          <div className="divider mt-24">
            <div className="divider-line" />
            <span className="divider-text">Don't have an account?</span>
            <div className="divider-line" />
          </div>

          <div className="auth-link-text">
            <Link to="/register" className="btn btn-secondary btn-full" style={{ textDecoration: 'none' }}>
              <span>🌾</span> Create Farmer Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;