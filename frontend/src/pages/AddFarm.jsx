import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { useToast } from "../components/Toast";

const SOIL_TYPES = [
  { value: "clay", label: "🟤 Clay" },
  { value: "sandy", label: "🟡 Sandy" },
  { value: "loamy", label: "🌿 Loamy" },
  { value: "silty", label: "⚫ Silty" },
  { value: "peaty", label: "🟫 Peaty" },
  { value: "chalky", label: "⬜ Chalky" },
];

const WATER_SOURCES = [
  { value: "river", label: "🌊 River" },
  { value: "well", label: "🪣 Well" },
  { value: "canal", label: "💧 Canal" },
  { value: "rainwater", label: "🌧️ Rainwater" },
  { value: "borewell", label: "⛽ Borewell" },
  { value: "pond", label: "🏞️ Pond" },
];

function AddFarm() {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    farm_name: "",
    total_area: "",
    area_unit: "",
    soil_type: "",
    water_source: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await api.post("/farms/add", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(`"${formData.farm_name}" has been added to your farms.`, "Farm Added!");
      setTimeout(() => navigate("/my-farms"), 1000);
    } catch (error) {
      console.log(error);
      toast.error("Could not add farm. Please check your inputs.", "Add Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-bg" />
      <div className="app-layout">
        <Navbar />
        <main className="main-content">

          {/* Header */}
          <div className="page-header">
            <div className="breadcrumb">
              <a href="/dashboard">Dashboard</a>
              <span className="breadcrumb-sep">›</span>
              <a href="/my-farms">My Farms</a>
              <span className="breadcrumb-sep">›</span>
              <span className="breadcrumb-current">Add Farm</span>
            </div>
            <h1 className="page-title">
              <span className="page-title-icon">➕</span>
              Add New Farm
            </h1>
            <p className="page-subtitle">Register a new farm to start tracking it</p>
          </div>

          {/* Form Card */}
          <div style={{ maxWidth: '680px' }}>
            <div className="card" style={{ padding: '32px', borderColor: 'rgba(34,197,94,0.2)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '28px',
                paddingBottom: '20px',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '10px',
                  background: 'var(--accent-green-dim)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '22px',
                }}>
                  🌾
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>
                    Farm Details
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Fill in the information about your farm</div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ animationDelay: '0.05s' }}>
                  <label className="form-label">🌱 Farm Name *</label>
                  <input
                    className="form-input"
                    type="text"
                    name="farm_name"
                    placeholder="e.g. Green Valley Farm"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group" style={{ animationDelay: '0.1s' }}>
                    <label className="form-label">📐 Total Area *</label>
                    <input
                      className="form-input"
                      type="number"
                      name="total_area"
                      placeholder="e.g. 5.5"
                      min="0"
                      step="0.01"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ animationDelay: '0.15s' }}>
                    <label className="form-label">📏 Area Unit *</label>
                    <select
                      className="form-select"
                      name="area_unit"
                      onChange={handleChange}
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Select Unit</option>
                      <option value="hectare">Hectare</option>
                      <option value="acre">Acre</option>
                      <option value="vigha">Vigha</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group" style={{ animationDelay: '0.2s' }}>
                    <label className="form-label">🌍 Soil Type</label>
                    <select
                      className="form-select"
                      name="soil_type"
                      onChange={handleChange}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Soil Type</option>
                      {SOIL_TYPES.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ animationDelay: '0.25s' }}>
                    <label className="form-label">💧 Water Source</label>
                    <select
                      className="form-select"
                      name="water_source"
                      onChange={handleChange}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Water Source</option>
                      {WATER_SOURCES.map(w => (
                        <option key={w.value} value={w.value}>{w.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preview card */}
                {formData.farm_name && (
                  <div style={{
                    background: 'var(--accent-green-dim)',
                    border: '1px solid var(--accent-green-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                    marginBottom: '20px',
                    animation: 'fadeIn 0.3s ease',
                  }}>
                    <div style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Preview
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>
                      🌿 {formData.farm_name}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {formData.total_area && formData.area_unit ? `📐 ${formData.total_area} ${formData.area_unit}` : ''}
                      {formData.soil_type ? ` · 🌍 ${formData.soil_type}` : ''}
                      {formData.water_source ? ` · 💧 ${formData.water_source}` : ''}
                    </div>
                  </div>
                )}

                <div className="flex gap-12" style={{ marginTop: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/my-farms')}
                    style={{ flex: '0 0 auto' }}
                  >
                    ← Cancel
                  </button>
                  <button
                    type="submit"
                    className={`btn btn-primary ${loading ? 'btn-loading' : ''}`}
                    style={{ flex: 1 }}
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="btn-spinner" /> Adding Farm…</>
                    ) : (
                      <><span>🌾</span> Add Farm</>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Help tip */}
            <div style={{
              marginTop: '16px',
              padding: '14px 16px',
              background: 'rgba(245,158,11,0.06)',
              border: '1px solid var(--accent-gold-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '13px',
              color: 'var(--text-secondary)',
              display: 'flex',
              gap: '10px',
            }}>
              <span>💡</span>
              <span>You can update farm details anytime from <strong style={{ color: 'var(--accent-gold)' }}>My Farms</strong>.</span>
            </div>
          </div>

        </main>
      </div>
    </>
  );
}

export default AddFarm;