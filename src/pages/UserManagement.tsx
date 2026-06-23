import React, { useState, useEffect } from 'react';
import { useAuth, getStoredUsers, deleteStoredUser, updateStoredUser, saveUser, type AuthUser } from '../context/AuthContext';
import { useLogs } from '../context/LogContext';
import { ShieldAlert, Trash2, Edit2, Plus, X, UserCog } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const UserManagement: React.FC = () => {
  const { user } = useAuth();
  const { logAction } = useLogs();
  const [users, setUsers] = useState<Array<AuthUser & { password?: string }>>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student');
  const [password, setPassword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setUsers(getStoredUsers());
  }, []);

  const refreshUsers = () => setUsers(getStoredUsers());

  if (user?.role !== 'Super Admin' && user?.role !== 'Admin') {
    return (
      <div className="card text-center" style={{ padding: '3rem', marginTop: '2rem' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ color: '#ef4444' }}>Access Denied</h2>
        <p>You do not have permission to access the User Management module. Only Administrators can view and modify users.</p>
      </div>
    );
  }

  const handleSave = () => {
    if (!name || !email || (!editingId && !password)) return;

    if (editingId) {
      updateStoredUser(editingId, { name, email, role, ...(password ? { password } : {}) });
      logAction('Updated User', `Updated role/details for user: ${email}`);
    } else {
      saveUser({ id: uuidv4(), name, email, role, password });
      logAction('Created User', `Created new user: ${email} with role ${role}`);
    }
    
    refreshUsers();
    closeModal();
  };

  const handleDelete = (id: string, userEmail: string) => {
    if (confirm(`Are you sure you want to delete ${userEmail}?`)) {
      deleteStoredUser(id);
      logAction('Deleted User', `Deleted user account: ${userEmail}`);
      refreshUsers();
    }
  };

  const openEditModal = (u: any) => {
    setEditingId(u.id);
    setName(u.name);
    setEmail(u.email);
    setRole(u.role);
    setPassword('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setName('');
    setEmail('');
    setRole('Student');
    setPassword('');
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Manage system access, roles, and permissions.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={15} /> Add User
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Hardcoded Super Admin for display purposes */}
            <tr style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <td>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <UserCog size={16} color="#3b82f6" /> Admin User
                </div>
              </td>
              <td>admin@ais.com</td>
              <td><span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#3b82f6', color: '#fff', fontWeight: 600 }}>Super Admin</span></td>
              <td className="text-right text-muted" style={{ fontSize: '0.8rem' }}>Cannot be modified</td>
            </tr>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span style={{ 
                    fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600,
                    background: u.role === 'Admin' ? 'rgba(59,130,246,0.1)' : 'var(--bg-secondary)',
                    color: u.role === 'Admin' ? '#3b82f6' : 'var(--text-color)'
                  }}>
                    {u.role}
                  </span>
                </td>
                <td className="text-right">
                  <button className="icon-btn" onClick={() => openEditModal(u)} style={{ marginRight: '0.5rem' }}><Edit2 size={16} /></button>
                  <button className="icon-btn" style={{ color: '#ef4444' }} onClick={() => handleDelete(u.id, u.email)}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-muted" style={{ padding: '2rem' }}>No custom users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit User' : 'Create New User'}</h2>
              <button className="icon-btn" onClick={closeModal}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select className="form-control" value={role} onChange={e => setRole(e.target.value)}>
                  <option>Admin</option>
                  <option>Instructor</option>
                  <option>Student</option>
                </select>
              </div>
              <div className="form-group">
                <label>{editingId ? 'New Password (leave blank to keep current)' : 'Password'}</label>
                <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={!name || !email || (!editingId && !password)}>
                Save User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
