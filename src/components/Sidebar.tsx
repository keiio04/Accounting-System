import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, ChevronDown,
  Scale, Users, Activity, LogOut, BookMarked,
  Layers, BarChart3, Building2, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCompany } from '../context/CompanyContext';
import './Layout.css';

const Sidebar: React.FC = () => {
  const [modulesOpen, setModulesOpen] = useState(true);
  const [adminOpen, setAdminOpen] = useState(true);
  const { user, logout } = useAuth();
  const { activeCompany } = useCompany();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };
  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'AD';

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
          <div className="flex items-center gap-2">
            <div style={{
              background: 'linear-gradient(135deg, #0ea5e9, #3b82f6, #4f46e5)',
              padding: '6px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.5), inset 0 2px 4px rgba(255,255,255,0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Subtle glass reflection effect inside the logo */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)' }} />
              <BarChart3 size={20} color="#ffffff" strokeWidth={2.5} style={{ zIndex: 1 }} />
            </div>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, background: 'linear-gradient(to right, #ffffff, #93c5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
              AccounTech
            </span>
          </div>
          {activeCompany && (
            <div style={{ fontSize: '0.75rem', color: '#60a5fa', fontWeight: 600, paddingLeft: '0.25rem', marginTop: '0.15rem' }}>
              {activeCompany.name}
            </div>
          )}
        </div>
      </div>

      <nav className="sidebar-nav">
        {/* Dashboard */}
        <div style={{ padding: '0 0.75rem', marginBottom: '0.5rem', pointerEvents: activeCompany ? 'auto' : 'none', opacity: activeCompany ? 1 : 0.5 }}>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={17} />
            <span>Dashboard</span>
          </NavLink>
        </div>

        {/* Modules Section */}
        <div className="nav-section" style={{ pointerEvents: activeCompany ? 'auto' : 'none', opacity: activeCompany ? 1 : 0.5 }}>
          <div className="nav-section-title" onClick={() => setModulesOpen(!modulesOpen)}>
            <span>Accounting Modules</span>
            <ChevronDown size={13} style={{ transform: modulesOpen ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }} />
          </div>
          {modulesOpen && (
            <div className="nav-subitems">
              <NavLink to="/journal" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <BookMarked size={15} />
                  <span>Journal Entries</span>
                </div>
              </NavLink>
              <NavLink to="/ledger" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <Layers size={15} />
                  <span>General Ledger</span>
                </div>
              </NavLink>
              <NavLink to="/trial-balance" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <Scale size={15} />
                  <span>Trial Balance</span>
                </div>
              </NavLink>
              <NavLink to="/statements" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <BarChart3 size={15} />
                  <span>Financial Statements</span>
                </div>
              </NavLink>
            </div>
          )}
        </div>

        {/* Admin Section */}
        <div className="nav-section">
          <div className="nav-section-title" onClick={() => setAdminOpen(!adminOpen)}>
            <span>Administration</span>
            <ChevronDown size={13} style={{ transform: adminOpen ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }} />
          </div>
          {adminOpen && (
            <div className="nav-subitems">
              <NavLink to="/company-setup" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <Building2 size={15} />
                  <span>Company Setup</span>
                </div>
              </NavLink>
              <NavLink to="/accounts" className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                <div className="flex items-center gap-2">
                  <BookOpen size={15} />
                  <span>Chart of Accounts</span>
                </div>
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      {(user?.role === 'Super Admin' || user?.role === 'Admin') && (
        <div style={{ padding: '0 0.75rem', marginBottom: '0.5rem' }}>
          <button 
            className="nav-link" 
            onClick={() => navigate('/admin/users')} 
            style={{ width: '100%', background: 'rgba(59,130,246,0.1)', color: '#60a5fa', justifyContent: 'center' }}
          >
            <Settings size={15} />
            ⚙️ Admin Panel
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2" style={{ color: 'var(--sidebar-muted)', fontSize: '0.8rem', minWidth: 0 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
              {initials}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ color: 'var(--sidebar-text)', fontWeight: 500, fontSize: '0.8rem', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name || 'Admin'}</div>
              <div style={{ fontSize: '0.7rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.role || 'Super Admin'}</div>
            </div>
          </div>
          <button className="icon-btn" style={{ color: 'var(--sidebar-muted)' }} onClick={handleLogout} title="Sign Out">
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
