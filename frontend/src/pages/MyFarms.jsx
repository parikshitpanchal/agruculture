import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { useToast } from "../components/Toast";

const SOIL_ICONS = {
  clay: '🟤', sandy: '🟡', loamy: '🌿', silty: '⚫', peaty: '🟫', chalky: '⬜',
};

const WATER_ICONS = {
  river: '🌊', well: '🪣', canal: '💧', rainwater: '🌧️', borewell: '⛽', pond: '🏞️',
};

function MyFarms() {
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [viewMode, setViewMode] = useState("cards"); // 'cards' | 'table'
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => { fetchFarms(); }, []);

  const fetchFarms = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await api.get("/farms/my-farms", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFarms(response.data.farms);
    } catch (error) {
      console.log(error);
      toast.error("Could not load farms. Please try again.", "Fetch Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/farms/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(`"${name}" has been removed.`, "Farm Deleted");
      fetchFarms();
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete farm. Try again.", "Delete Failed");
    } finally {
      setDeletingId(null);
    }
  };

  const searchFarm = async () => {
    if (!keyword.trim()) { fetchFarms(); return; }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await api.get(`/farms/search?keyword=${keyword}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFarms(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Search failed. Please try again.", "Search Error");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') searchFarm();
  };

  const getSoilIcon = (type) => SOIL_ICONS[type?.toLowerCase()] || '🌍';
  const getWaterIcon = (src) => WATER_ICONS[src?.toLowerCase()] || '💧';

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
              <span className="breadcrumb-current">My Farms</span>
            </div>
            <div className="flex-between">
              <div>
                <h1 className="page-title">
                  <span className="page-title-icon">🌾</span>
                  My Farms
                </h1>
                <p className="page-subtitle">Manage and monitor all your registered farms</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/add-farm')}
                style={{ flexShrink: 0 }}
              >
                <span>➕</span> Add Farm
              </button>
            </div>

            {/* Search + View toggle */}
            <div className="page-actions" style={{ marginTop: '20px' }}>
              <div className="search-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search farms by name, soil type…"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <button className="btn btn-primary" onClick={searchFarm}>
                🔍 Search
              </button>
              {keyword && (
                <button className="btn btn-secondary" onClick={() => { setKeyword(''); fetchFarms(); }}>
                  ✕ Clear
                </button>
              )}
              {/* View toggle */}
              <div style={{ display: 'flex', gap: '4px', marginLeft: 'auto' }}>
                <button
                  className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setViewMode('cards')}
                  title="Card view"
                >
                  ⊞
                </button>
                <button
                  className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setViewMode('table')}
                  title="Table view"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="loading-screen">
              <div className="loading-spinner" />
              <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Loading farms…</span>
            </div>
          )}

          {/* Empty State */}
          {!loading && farms.length === 0 && (
            <div className="table-wrapper">
              <div className="empty-state">
                <div className="empty-state-icon">🌾</div>
                <div className="empty-state-title">No farms found</div>
                <p className="empty-state-text">
                  {keyword ? `No farms match "${keyword}". Try a different keyword.` : "You haven't registered any farms yet."}
                </p>
                <button className="btn btn-primary" onClick={() => navigate('/add-farm')}>
                  ➕ Add Your First Farm
                </button>
              </div>
            </div>
          )}

          {/* CARD VIEW */}
          {!loading && farms.length > 0 && viewMode === 'cards' && (
            <div className="farm-cards-grid">
              {farms.map((farm, i) => (
                <div
                  className="farm-card"
                  key={farm._id}
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className="farm-card-header">
                    <div>
                      <div className="farm-card-name">{farm.farm_name}</div>
                      <div className="farm-card-area">
                        📐 {farm.total_area} {farm.area_unit}
                      </div>
                    </div>
                    <div className="farm-card-icon">🌿</div>
                  </div>

                  <div className="farm-card-body">
                    <div className="farm-card-detail">
                      <span className="farm-card-detail-label">
                        {getSoilIcon(farm.soil_type)} Soil Type
                      </span>
                      <span className="badge badge-gold">{farm.soil_type || '—'}</span>
                    </div>
                    <div className="farm-card-detail">
                      <span className="farm-card-detail-label">
                        {getWaterIcon(farm.water_source)} Water Source
                      </span>
                      <span className="badge badge-blue">{farm.water_source || '—'}</span>
                    </div>
                    <div className="farm-card-detail">
                      <span className="farm-card-detail-label">📏 Area Unit</span>
                      <span className="badge badge-green">{farm.area_unit || '—'}</span>
                    </div>
                  </div>

                  <div className="farm-card-actions">
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => navigate(`/edit-farm/${farm._id}`)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className={`btn btn-danger btn-sm ${deletingId === farm._id ? 'btn-loading' : ''}`}
                      style={{ flex: 1 }}
                      onClick={() => handleDelete(farm._id, farm.farm_name)}
                      disabled={deletingId === farm._id}
                    >
                      {deletingId === farm._id ? (
                        <><span className="btn-spinner" /> Deleting…</>
                      ) : (
                        <>🗑️ Delete</>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TABLE VIEW */}
          {!loading && farms.length > 0 && viewMode === 'table' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Farm Name</th>
                    <th>Area</th>
                    <th>Soil Type</th>
                    <th>Water Source</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {farms.map((farm, i) => (
                    <tr key={farm._id}>
                      <td style={{ color: 'var(--text-muted)', fontWeight: '400' }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '18px' }}>🌿</span>
                          {farm.farm_name}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-green">{farm.total_area} {farm.area_unit}</span>
                      </td>
                      <td>
                        <span className="badge badge-gold">
                          {getSoilIcon(farm.soil_type)} {farm.soil_type || '—'}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-blue">
                          {getWaterIcon(farm.water_source)} {farm.water_source || '—'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => navigate(`/edit-farm/${farm._id}`)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className={`btn btn-danger btn-sm ${deletingId === farm._id ? 'btn-loading' : ''}`}
                            onClick={() => handleDelete(farm._id, farm.farm_name)}
                            disabled={deletingId === farm._id}
                          >
                            {deletingId === farm._id ? <span className="btn-spinner" /> : '🗑️'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Footer */}
              <div style={{
                padding: '12px 20px',
                borderTop: '1px solid var(--border)',
                fontSize: '13px',
                color: 'var(--text-muted)',
              }}>
                Showing {farms.length} farm{farms.length !== 1 ? 's' : ''}
              </div>
            </div>
          )}

        </main>
      </div>
    </>
  );
}

export default MyFarms;