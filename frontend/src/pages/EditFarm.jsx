import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

function EditFarm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [changed, setChanged] = useState(false);
  const [original, setOriginal] = useState(null);

  const [formData, setFormData] = useState({
    farm_name: "",
    total_area: "",
    area_unit: "",
    soil_type: "",
    water_source: "",
  });

  useEffect(() => { fetchFarm(); }, []);

  const fetchFarm = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await api.get(`/farms/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFormData(response.data);
      setOriginal(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Could not load farm details.", "Fetch Failed");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const updated = { ...formData, [e.target.name]: e.target.value };
    setFormData(updated);
    setChanged(JSON.stringify(updated) !== JSON.stringify(original));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await api.put(`/farms/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(`"${formData.farm_name}" has been updated.`, "Farm Updated!");
      setTimeout(() => navigate("/my-farms"), 1000);
    } catch (error) {
      console.log(error);
      toast.error("Could not update farm. Please try again.", "Update Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(original);
    setChanged(false);
  };

  if (fetching) {
    return (
      <>
        <div className="page-bg" />
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <div className="loading-screen">
              <div className="loading-spinner" />
              <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Loading farm details…</span>
            </div>
          </main>
        </div>
      </>
    );
  }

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
              <span className="breadcrumb-current">Edit Farm</span>
            </div>
            <h1 className="page-title">
              <span className="page-title-icon">✏️</span>
              Edit Farm
            </h1>
            <p className="page-subtitle">Update the details for <strong style={{ color: 'var(--accent-green)' }}>{formData.farm_name}</strong></p>
          </div>

          <div style={{ maxWidth: '680px' }}>

            {/* Changed indicator */}
            {changed && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 16px',
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: 'var(--radius-md)',
                marginBottom: '20px',
                animation: 'slideDown 0.3s ease',
                fontSize: '13px',
                color: 'var(--accent-gold)',
              }}>
                <span>⚠️</span>
                <span style={{ flex: 1 }}>You have unsaved changes.</span>
                <button className="btn btn-secondary btn-sm" onClick={handleReset}>
                  ↩ Reset
                </button>
              </div>
            )}

            {/* Form Card */}
            <div className="card" style={{ padding: '32px', borderColor: 'rgba(245,158,11,0.2)' }}>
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
                  background: 'var(--accent-gold-dim)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '22px',
                }}>
                  ✏️
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>
                    Update Farm Details
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Modify information for this farm</div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ animationDelay: '0.05s' }}>
                  <label className="form-label">🌱 Farm Name *</label>
                  <input
                    className="form-input"
                    type="text"
                    name="farm_name"
                    value={formData.farm_name}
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
                      value={formData.total_area}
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
                      value={formData.area_unit}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Unit</option>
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
                      value={formData.soil_type}
                      onChange={handleChange}
                    >
                      <option value="">Select Soil Type</option>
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
                      value={formData.water_source}
                      onChange={handleChange}
                    >
                      <option value="">Select Water Source</option>
                      {WATER_SOURCES.map(w => (
                        <option key={w.value} value={w.value}>{w.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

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
                    className={`btn btn-gold ${loading ? 'btn-loading' : ''}`}
                    style={{ flex: 1 }}
                    disabled={loading || !changed}
                  >
                    {loading ? (
                      <><span className="btn-spinner" /> Saving…</>
                    ) : (
                      <><span>💾</span> Save Changes</>
                    )}
                  </button>
                </div>

                {!changed && (
                  <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', marginTop: '12px' }}>
                    No changes detected — modify fields to enable saving.
                  </p>
                )}
              </form>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}

export default EditFarm;