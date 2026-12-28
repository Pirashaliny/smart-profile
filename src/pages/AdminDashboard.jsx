import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, appUrl } from '../supabase';
import { FaUsers, FaGlobe, FaFileAlt, FaTrash, FaSignOutAlt, FaSearch, FaEye } from 'react-icons/fa';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [msg, setMsg]           = useState({ text: '', type: '' });
  const [deleting, setDeleting] = useState(null);

  /* ── Auth guard ── */
  useEffect(() => {
    if (!sessionStorage.getItem('sp_admin')) {
      navigate('/admin');
    } else {
      loadData();
    }
  }, []);

  /* ── Load all portfolios ── */
  async function loadData() {
    setLoading(true);
    const { data, error } = await db
      .from('portfolios')
      .select('id, username, template, theme, published, data')
      .order('username');
    if (error) {
      flash(error.message, 'error');
    } else {
      setUsers(data || []);
    }
    setLoading(false);
  }

  function flash(text, type = 'ok') {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 4000);
  }

  /* ── Delete user profile ── */
  async function deleteUser(user) {
    if (!window.confirm(`Delete profile "${user.username}"? This cannot be undone.`)) return;
    setDeleting(user.id);
    const { error } = await db.from('portfolios').delete().eq('id', user.id);
    setDeleting(null);
    if (error) { flash(error.message, 'error'); return; }
    setUsers(prev => prev.filter(u => u.id !== user.id));
    flash(`Deleted "${user.username}" successfully.`, 'ok');
  }

  function logout() {
    sessionStorage.removeItem('sp_admin');
    navigate('/admin');
  }

  /* ── Filtered list ── */
  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    return (
      (u.username || '').toLowerCase().includes(q) ||
      (u.data?.name || '').toLowerCase().includes(q) ||
      (u.data?.email || '').toLowerCase().includes(q)
    );
  });

  /* ── Stats ── */
  const totalUsers     = users.length;
  const totalPublished = users.filter(u => u.published).length;
  const totalDraft     = users.filter(u => !u.published).length;

  return (
    <div className="adm-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>

      {/* ── Top bar ── */}
      <header className="adm-topbar glass">
        <div className="adm-topbar-left">
          <div className="logo-mark" style={{ background: 'linear-gradient(135deg,#ff6fb5,#9b5cff)', width: 32, height: 32, fontSize: 14 }}>A</div>
          <span className="adm-brand">Admin Panel</span>
        </div>
        <button className="btn btn-sm adm-logout" onClick={logout}>
          <FaSignOutAlt size={13}/> Logout
        </button>
      </header>

      <div className="adm-container">

        {/* ── Stats ── */}
        <div className="adm-stats">
          <div className="adm-stat-card glass">
            <FaUsers size={22} color="#38d5ff"/>
            <div>
              <p className="adm-stat-num">{totalUsers}</p>
              <p className="adm-stat-label">Total Users</p>
            </div>
          </div>
          <div className="adm-stat-card glass">
            <FaGlobe size={22} color="#4eff91"/>
            <div>
              <p className="adm-stat-num">{totalPublished}</p>
              <p className="adm-stat-label">Published</p>
            </div>
          </div>
          <div className="adm-stat-card glass">
            <FaFileAlt size={22} color="#ffd166"/>
            <div>
              <p className="adm-stat-num">{totalDraft}</p>
              <p className="adm-stat-label">Drafts</p>
            </div>
          </div>
        </div>

        {/* ── Message ── */}
        {msg.text && (
          <div className={`adm-msg ${msg.type}`}>{msg.text}</div>
        )}

        {/* ── Users table ── */}
        <div className="adm-table-wrap glass">
          <div className="adm-table-header">
            <h2 className="adm-table-title">All Users</h2>
            <div className="adm-search-wrap">
              <FaSearch size={12} color="var(--muted)"/>
              <input
                type="text"
                placeholder="Search by name, username or email…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="adm-search"
              />
            </div>
          </div>

          {loading ? (
            <div className="adm-loading">
              <div className="dash-spinner"/>
            </div>
          ) : filtered.length === 0 ? (
            <div className="adm-empty">
              {search ? 'No results found.' : 'No users registered yet.'}
            </div>
          ) : (
            <div className="adm-table-scroll">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Username / Link</th>
                    <th>Email</th>
                    <th>Template</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u.id}>
                      <td className="adm-td-num">{i + 1}</td>
                      <td>
                        <div className="adm-user-cell">
                          <div className="adm-avatar">
                            {u.data?.photo
                              ? <img src={u.data.photo} alt="" className="adm-avatar-img"/>
                              : <span>{(u.data?.name || u.username || '?')[0].toUpperCase()}</span>
                            }
                          </div>
                          <div>
                            <p className="adm-user-name">{u.data?.name || '—'}</p>
                            <p className="adm-user-pos">{u.data?.position || ''}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="adm-username">/{u.username}</span>
                      </td>
                      <td className="adm-email">{u.data?.email || '—'}</td>
                      <td>
                        <span className="adm-badge adm-badge-tpl">{u.template}</span>
                      </td>
                      <td>
                        {u.published
                          ? <span className="adm-badge adm-badge-live">● Live</span>
                          : <span className="adm-badge adm-badge-draft">Draft</span>
                        }
                      </td>
                      <td>
                        <div className="adm-actions">
                          {u.published && (
                            <a
                              href={appUrl(u.username)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm adm-view-btn"
                              title="View profile"
                            >
                              <FaEye size={12}/> View
                            </a>
                          )}
                          <button
                            className="btn btn-sm btn-danger adm-del-btn"
                            onClick={() => deleteUser(u)}
                            disabled={deleting === u.id}
                            title="Delete profile"
                          >
                            {deleting === u.id
                              ? '…'
                              : <><FaTrash size={11}/> Delete</>
                            }
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
