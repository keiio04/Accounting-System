import React, { useState } from 'react';
import { useCompany, type Company } from '../context/CompanyContext';
import { useLogs } from '../context/LogContext';
import { Building2, Plus, Edit2, Trash2, CheckCircle, ArrowRight } from 'lucide-react';
import type { BusinessType } from '../utils/businessTypeAccounts';

const CompanySetup: React.FC = () => {
  const { companies, activeCompany, addCompany, updateCompany, deleteCompany, switchCompany } = useCompany();
  const { logAction } = useLogs();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [businessType, setBusinessType] = useState<BusinessType>('Service');
  const [fiscalYearEnd, setFiscalYearEnd] = useState('December 31');

  const openModal = (company?: Company) => {
    if (company) {
      setEditingId(company.id);
      setName(company.name);
      setAddress(company.address);
      setBusinessType(company.businessType);
      setFiscalYearEnd(company.fiscalYearEnd);
    } else {
      setEditingId(null);
      setName('');
      setAddress('');
      setBusinessType('Service');
      setFiscalYearEnd('December 31');
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingId) {
      const existing = companies.find(c => c.id === editingId);
      if (existing) {
        updateCompany({ ...existing, name, address, businessType, fiscalYearEnd });
        logAction('Updated Company', `Updated company profile: ${name}`);
      }
    } else {
      addCompany({ name, address, businessType, fiscalYearEnd });
      logAction('Created Company', `Setup a new company: ${name} (${businessType})`);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string, compName: string) => {
    if (window.confirm(`Are you sure you want to delete ${compName}? All associated accounts, transactions, and notes will be permanently lost!`)) {
      deleteCompany(id);
      logAction('Deleted Company', `Deleted company and all associated data: ${compName}`);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Company Setup</h1>
          <p className="page-subtitle">Manage your businesses, select business types, and switch active companies.</p>
        </div>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={15} /> Add Company
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {companies.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--sidebar-muted)' }}>
            <Building2 size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
            <h3>No companies setup yet</h3>
            <p>Get started by adding your first company to the Accounting Information System.</p>
            <button className="btn btn-primary" onClick={() => openModal()} style={{ marginTop: '1rem' }}>
              <Plus size={15} /> Setup First Company
            </button>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Company Name</th>
                <th>Business Type</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(c => (
                <tr key={c.id} style={{ backgroundColor: activeCompany?.id === c.id ? 'var(--bg-tertiary)' : 'transparent' }}>
                  <td>
                    {activeCompany?.id === c.id ? (
                      <span className="badge badge-success"><CheckCircle size={12} /> Active</span>
                    ) : (
                      <button className="btn btn-secondary" onClick={() => switchCompany(c.id)} style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>
                        Switch <ArrowRight size={12} />
                      </button>
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{c.name}</td>
                  <td>
                    <span className="badge badge-blue">{c.businessType}</span>
                  </td>
                  <td className="text-muted">{c.address || '—'}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="icon-btn" onClick={() => openModal(c)} title="Edit Company">
                        <Edit2 size={15} />
                      </button>
                      <button className="icon-btn" style={{ color: 'var(--danger-color)' }} onClick={(e) => { e.stopPropagation(); handleDelete(c.id, c.name); }} title="Delete Company">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Modal ── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 500 }}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Company' : 'Add New Company'}</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <form id="companyForm" onSubmit={handleSave} className="flex flex-col gap-4">
                <div className="form-group">
                  <label>Company Name <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. LSPU Enterprises" />
                </div>
                
                <div className="form-group">
                  <label>Business Type <span className="text-danger">*</span></label>
                  <select className="form-control" required value={businessType} onChange={e => setBusinessType(e.target.value as BusinessType)}>
                    <option value="Service">Service Business (e.g. Consulting, Repair)</option>
                    <option value="Merchandising">Merchandising Business (e.g. Retail, Trading)</option>
                    <option value="Manufacturing">Manufacturing Business (e.g. Factory, Assembly)</option>
                  </select>
                  <p className="text-muted" style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    This determines the default Chart of Accounts template that will be loaded.
                  </p>
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input type="text" className="form-control" value={address} onChange={e => setAddress(e.target.value)} placeholder="e.g. San Pablo City, Laguna" />
                </div>

                <div className="form-group">
                  <label>Accounting Period (Calendar Year)</label>
                  <select className="form-control" value={fiscalYearEnd} disabled>
                    <option value="December 31">Ends on December 31</option>
                  </select>
                  <p className="text-muted" style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    As per requirements, period follows the Calendar Year ending December 31.
                  </p>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button type="submit" form="companyForm" className="btn btn-primary">
                {editingId ? 'Save Changes' : 'Create Company'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanySetup;
