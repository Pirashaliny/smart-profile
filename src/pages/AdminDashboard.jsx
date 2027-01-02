import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, appUrl } from '../supabase';
import {
  FaUsers, FaGlobe, FaFileAlt, FaTrash,
  FaSignOutAlt, FaSearch, FaEye, FaShieldAlt,
  FaChartBar, FaSyncAlt, FaBell, FaCheckDouble
} from 'react-icons/fa';
import './AdminDashboard.css';

const NOTIF_KEY = 'sp_admin_seen_ids';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [msg, setMsg]               = useState({ text: '', type: '' });
  const [deleting, setDeleting]     = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [notifOpen, setNotifOpen]   = useState(false);
  const [seenIds, setSeenIds]       = useState(() => {
    try { return JSON.parse(localStorage.getItem(NOTIF_KEY) || '[]'); } catch { return []; }
  });
  const notifRef = useRef(null);

  useEffect(() => {
    if (!sessionStorage.getItem('sp_admin')) {
      navigate('/admin');
    } else {
      loadData();
    }
  }, []);

  // Close notif dropdown on outside click
  useEffect(() => {
    function handle(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  async function loadData(isRefresh = false) {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    const { data, error } = await db
      .from('portfolios')
      .select('id, username, template, theme, published, data')
      .order('username');
    if (error) flash(error.message, 'error');
    else setUsers(data || []);
    setLoading(false);
    setRefreshing(false);
  }

  function flash(text, type = 'ok') {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 4000);
  }

  async function deleteUser(user) {
    if (!window.confirm(`Delete "${user.username}"? This cannot be undone.`)) return;
    setDeleting(user.id);

    // Sign in as admin first to get auth context, then delete via auth.admin API
    // Since we use anon key, we delete from portfolios first (cascades to auth.users via FK)
    const { error: delError } = await db
      .from('portfolios')
      .delete()
      .eq('id', user.id);

    if (delError) {
      setDeleting(null);
      flash(`Delete failed: ${delError.message}`, 'error');
      return;
    }

    setDeleting(null);
    setUsers(prev => prev.filter(u => u.id !== user.id));
    const updated = seenIds.filter(id => id !== user.id);
    setSeenIds(updated);
    localStorage.setItem(NOTIF_KEY, JSON.stringify(updated));
    flash(`Deleted "${user.username}" successfully.`, 'ok');
  }

  function logout() {
    sessionStorage.removeItem('sp_admin');
    navigate('/admin');
  }

  function markAllSeen() {
    const allIds = users.map(u => u.id);
    setSeenIds(allIds);
    localStorage.setItem(NOTIF_KEY, JSON.stringify(allIds));
  }

  // Notifications = users not yet seen
  const notifications = users.filter(u => !seenIds.includes(u.id));
  const unreadCount   = notifications.length;

  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    return (
      (u.username || '').toLowerCase().includes(q) ||
      (u.data?.name || '').toLowerCase().includes(q) ||
      (u.data?.email || '').toLowerCase().includes(q)
    );
  });

  const totalUsers     = users.length;
  const totalPublished = users.filter(u => u.published).length;
  const totalDraft     = users.filter(u => !u.published).length;

  const stats = [
    { icon: <FaUsers size={20}/>,    label: 'Total Users',  value: totalUsers,     color: '#38d5ff', bg: 'rgba(56,213,255,0.1)'  },
    { icon: <FaGlobe size={20}/>,    label: 'Published',    value: totalPublished, color: '#4eff91', bg: 'rgba(78,255,145,0.1)'  },
    { icon: <FaFileAlt size={20}/>,  label: 'Drafts',       value: totalDraft,     color: '#ffd166', bg: 'rgba(255,209,102,0.1)' },
    { icon: <FaChartBar size={20}/>, label: 'Publish Rate', value: totalUsers ? Math.round((totalPublished/totalUsers)*100)+'%' : '0%', color: '#ff6fb5', bg: 'rgba(255,111,181,0.1)' },
  ];

  return (
    <div className="adm-page">

      {/* ── Sidebar ── */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-logo">
          <div className="adm-logo-icon">
            <FaShieldAlt size={18} color="#fff"/>
          </div>
          <div>
            <p className="adm-logo-title">SmartProfile</p>
            <p className="adm-logo-sub">Admin Console</p>
          </div>
        </div>

        <nav className="adm-nav">
          <div className="adm-nav-label">Main</div>
          <div className="adm-nav-item active">
            <FaUsers size={15}/>
            <span>Users</span>
          </div>
        </nav>

        <div className="adm-sidebar-footer">
          <div className="adm-admin-info">
            <div className="adm-admin-avatar">A</div>
            <div>
              <p className="adm-admin-name">Administrator</p>
              <p className="adm-admin-role">Super Admin</p>
            </div>
          </div>
          <button className="adm-logout-btn" onClick={logout} title="Logout">
            <FaSignOutAlt size={15}/>
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="adm-main">

        {/* Top header */}
        <header className="adm-header">
          <div>
            <h1 className="adm-header-title">Dashboard</h1>
            <p className="adm-header-sub">Manage all user profiles</p>
          </div>

          <div className="adm-header-right">
            {/* Notification bell */}
            <div className="adm-notif-wrap" ref={notifRef}>
              <button
                className="adm-notif-btn"
                onClick={() => setNotifOpen(o => !o)}
                title="Notifications"
              >
                <FaBell size={16}/>
                {unreadCount > 0 && (
                  <span className="adm-notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
                )}
              </button>

              {notifOpen && (
                <div className="adm-notif-dropdown">
                  <div className="adm-notif-head">
                    <span>Notifications</span>
                    {unreadCount > 0 && (
                      <button className="adm-notif-mark" onClick={markAllSeen}>
                        <FaCheckDouble size={11}/> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="adm-notif-list">
                    {notifications.length === 0 ? (
                      <div className="adm-notif-empty">
                        <FaBell size={22} opacity={0.2}/>
                        <p>All caught up!</p>
                      </div>
                    ) : (
                      notifications.slice(0, 8).map(u => (
                        <div className="adm-notif-item" key={u.id}>
                          <div className="adm-notif-avatar">
                            {u.data?.photo
                              ? <img src={u.data.photo} alt="" className="adm-avatar-img"/>
                              : <span>{(u.data?.name || u.username || '?')[0].toUpperCase()}</span>
                            }
                          </div>
                          <div className="adm-notif-text">
                            <p className="adm-notif-name">{u.data?.name || u.username}</p>
                            <p className="adm-notif-sub">New user joined · <span style={{color: u.published ? '#4eff91' : '#ffd166'}}>{u.published ? 'Published' : 'Draft'}</span></p>
                          </div>
                          <span className="adm-notif-dot"/>
                        </div>
                      ))
                    )}
                  </div>
                  {notifications.length > 8 && (
                    <div className="adm-notif-more">+{notifications.length - 8} more</div>
                  )}
                </div>
              )}
            </div>

            {/* Refresh */}
            <button
              className="adm-refresh-btn"
              onClick={() => loadData(true)}
              disabled={refreshing}
              title="Refresh"
            >
              <FaSyncAlt size={13} className={refreshing ? 'adm-spin' : ''}/>
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>
        </header>

        <div className="adm-content">

          {/* Stats */}
          <div className="adm-stats">
            {stats.map((s, i) => (
              <div className="adm-stat-card" key={i} style={{ '--sc': s.color, '--sb': s.bg }}>
                <div className="adm-stat-icon">{s.icon}</div>
                <div>
                  <p className="adm-stat-num">{s.value}</p>
                  <p className="adm-stat-label">{s.label}</p>
                </div>
                <div className="adm-stat-glow"/>
              </div>
            ))}
          </div>

          {/* Message */}
          {msg.text && (
            <div className={`adm-msg adm-msg-${msg.type}`}>{msg.text}</div>
          )}

          {/* Table card */}
          <div className="adm-card">
            <div className="adm-card-header">
              <div>
                <h2 className="adm-card-title">All Users</h2>
                <p className="adm-card-sub">{filtered.length} of {totalUsers} users</p>
              </div>
              <div className="adm-search-box">
                <FaSearch size={12}/>
                <input
                  type="text"
                  placeholder="Search name, username, email…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="adm-search-input"
                />
              </div>
            </div>

            {loading ? (
              <div className="adm-loader">
                <div className="adm-spinner"/>
                <p>Loading users…</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="adm-empty">
                <FaUsers size={32} opacity={0.2}/>
                <p>{search ? 'No results found.' : 'No users registered yet.'}</p>
              </div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>User</th>
                      <th>Link</th>
                      <th>Email</th>
                      <th>Template</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((u, i) => (
                      <tr key={u.id}>
                        <td className="adm-td-idx">{i + 1}</td>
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
                              <p className="adm-user-pos">{u.data?.position || 'No position'}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="adm-chip adm-chip-link">/{u.username}</span>
                        </td>
                        <td className="adm-td-email">{u.data?.email || '—'}</td>
                        <td>
                          <span className="adm-chip adm-chip-tpl">{u.template}</span>
                        </td>
                        <td>
                          {u.published
                            ? <span className="adm-chip adm-chip-live"><span className="adm-dot"/>Live</span>
                            : <span className="adm-chip adm-chip-draft">Draft</span>
                          }
                        </td>
                        <td>
                          <div className="adm-row-actions">
                            {u.published && (
                              <a
                                href={appUrl(u.username)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="adm-btn-view"
                                title="View live profile"
                              >
                                <FaEye size={12}/> View
                              </a>
                            )}
                            <button
                              className="adm-btn-delete"
                              onClick={() => deleteUser(u)}
                              disabled={deleting === u.id}
                            >
                              {deleting === u.id
                                ? <span className="adm-spinner-sm"/>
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
    </div>
  );
}
