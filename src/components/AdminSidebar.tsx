import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Activity, Users, LogOut, ArrowLeft } from 'lucide-react';
import '../App.css'; // Uses existing sidebar styles

const AdminSidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ShieldCheck size={24} color="var(--primary-color)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700 }}>Admin Panel</h2>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>System Administration</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">System</div>
        <NavLink to="/admin/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={18} />
          User Management
        </NavLink>
        <NavLink to="/admin/logs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Activity size={18} />
          Activity Logs
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">{user?.name.charAt(0)}</div>
          <div className="user-info">
            <div className="user-name">{user?.name}</div>
            <div className="user-role" style={{ color: '#fbbf24', fontWeight: 600 }}>{user?.role}</div>
          </div>
        </div>

        <button className="nav-link" onClick={() => navigate('/dashboard')} style={{ width: '100%', marginBottom: '0.5rem', justifyContent: 'center', background: 'rgba(255,255,255,0.1)' }}>
          <ArrowLeft size={16} />
          Back to Accounting
        </button>

        <button className="nav-link" onClick={handleLogout} style={{ width: '100%', color: '#fca5a5' }}>
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
