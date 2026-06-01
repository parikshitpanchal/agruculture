import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../components/Toast";

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
];

function Register() {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    full_name: "",
    mobile_no: "",
    email: "",
    password: "",
    address: "",
    state: "",
    district: "",
    village: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/farmers/register", formData);
      toast.success(response.data.message || "Account created! Please login.", "Registration Successful");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.log(error);
      toast.error("Registration failed. Please check your details.", "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (!formData.full_name || !formData.mobile_no || !formData.email || !formData.password) {
      toast.warning("Please fill all required fields before continuing.", "Incomplete");
      return;
    }
    setStep(2);
  };

  return (
    <>
      <div className="page-bg" />
      <div className="auth-page" style={{ alignItems: 'flex-start', paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="auth-bg-shape auth-bg-shape-1" />
        <div className="auth-bg-shape auth-bg-shape-2" />

        <div className="auth-card" style={{ maxWidth: '520px' }}>
          {/* Logo */}
          <div className="auth-logo">
            <div className="auth-logo-icon">🌱</div>
            <div>
              <div className="auth-logo-text">AgriManage</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Farm Management Platform</div>
            </div>
          </div>

          <h1 className="auth-title">Create Your Account 🌾</h1>
          <p className="auth-subtitle">Join thousands of farmers managing their farms digitally</p>

          {/* Step indicator */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
            {[1, 2].map(s => (
              <div key={s} style={{
                flex: 1,
                height: '4px',
                borderRadius: '100px',
                background: s <= step ? 'var(--accent-green)' : 'var(--border)',
                transition: 'background 0.3s ease',
              }} />
            ))}
          </div>

          {step === 1 ? (
            <form onSubmit={nextStep}>
              <div style={{ fontSize: '13px', color: 'var(--accent-green)', fontWeight: '600', marginBottom: '16px' }}>
                Step 1 of 2 — Personal Information
              </div>

              <div className="form-group" style={{ animationDelay: '0.05s' }}>
                <label className="form-label">👤 Full Name *</label>
                <input
                  className="form-input"
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  placeholder="Your full name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group" style={{ animationDelay: '0.1s' }}>
                  <label className="form-label">📱 Mobile Number *</label>
                  <input
                    className="form-input"
                    type="text"
                    name="mobile_no"
                    value={formData.mobile_no}
                    placeholder="+91 XXXXXXXXXX"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group" style={{ animationDelay: '0.15s' }}>
                  <label className="form-label">📧 Email Address *</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="you@example.com"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ animationDelay: '0.2s' }}>
                <label className="form-label">🔒 Password *</label>
                <input
                  className="form-input"
                  type="password"
                  name="password"
                  value={formData.password}
                  placeholder="Create a strong password"
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full mt-16">
                Continue → Location Details
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ fontSize: '13px', color: 'var(--accent-gold)', fontWeight: '600', marginBottom: '16px' }}>
                Step 2 of 2 — Location Details
              </div>

              <div className="form-group" style={{ animationDelay: '0.05s' }}>
                <label className="form-label">📍 Address</label>
                <input
                  className="form-input"
                  type="text"
                  name="address"
                  value={formData.address}
                  placeholder="Street address"
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group" style={{ animationDelay: '0.1s' }}>
                  <label className="form-label">🗺️ State</label>
                  <select
                    className="form-select"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  >
                    <option value="">Select State</option>
                    {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ animationDelay: '0.15s' }}>
                  <label className="form-label">🏙️ District</label>
                  <input
                    className="form-input"
                    type="text"
                    name="district"
                    value={formData.district}
                    placeholder="Your district"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group" style={{ animationDelay: '0.2s' }}>
                <label className="form-label">🏘️ Village</label>
                <input
                  className="form-input"
                  type="text"
                  name="village"
                  value={formData.village}
                  placeholder="Your village name"
                  onChange={handleChange}
                />
              </div>

              <div className="flex gap-8 mt-16">
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ flex: '0 0 auto' }}
                  onClick={() => setStep(1)}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className={`btn btn-primary ${loading ? 'btn-loading' : ''}`}
                  style={{ flex: 1 }}
                  disabled={loading}
                >
                  {loading ? (
                    <><span className="btn-spinner" /> Creating Account…</>
                  ) : (
                    <><span>🌾</span> Create Account</>
                  )}
                </button>
              </div>
            </form>
          )}

          <div className="auth-link-text">
            Already have an account?{' '}
            <Link to="/" className="auth-link">Sign In</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;