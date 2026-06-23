import React from 'react';
import { Sun, Moon, Bell, Search, ChevronDown, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import './Layout.css';

const PAGE_NAMES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/journal': 'Journal Entries',
  '/ledger': 'General Ledger',
  '/trial-balance': 'Trial Balance',
  '/statements': 'Financial Statements',
  '/accounts': 'Chart of Accounts',
  '/users': 'User Management',
  '/logs': 'Activity Logs',
};

const Topbar: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pageName = PAGE_NAMES[location.pathname] ?? 'Dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'AD';

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="breadcrumb">
          <span>Accounting</span>
          <span style={{ color: 'var(--border-strong)' }}>/</span>
          <span className="breadcrumb-current">{pageName}</span>
        </div>
      </div>

      <div className="topbar-search" style={{ position: 'relative' }}>
        <Search size={14} className="topbar-search-icon" style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input
          type="text"
          className="form-control"
          placeholder="Search accounts, entries…"
          style={{ paddingLeft: '2.5rem', borderRadius: '999px', height: '36px', fontSize: '0.825rem', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        />
      </div>

      <div className="topbar-actions">
        <button className="icon-btn" onClick={toggleTheme} title={isDark ? 'Light Mode' : 'Dark Mode'}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="topbar-divider" />

        <button className="icon-btn" style={{ position: 'relative' }}>
          <Bell size={18} />
          <span style={{
            position: 'absolute', top: 4, right: 4,
            width: 8, height: 8, borderRadius: '50%',
            background: '#ef4444',
            border: '2px solid var(--bg-secondary)'
          }} />
        </button>

        <div className="topbar-divider" />

        <div className="user-profile">
          <div className="user-avatar">{initials}</div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'Admin'}</span>
            <span className="user-role">{user?.role || 'Super Admin'}</span>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--text-muted)', marginLeft: 2 }} />
        </div>

        <div className="topbar-divider" />

        <button className="icon-btn" onClick={handleLogout} title="Sign Out" style={{ color: 'var(--danger-color)' }}>
          <LogOut size={17} />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
