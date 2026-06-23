import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import type { Account, AccountCategory, AccountSubCategory } from '../utils/mockData';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const ChartOfAccounts: React.FC = () => {
  const { accounts, addAccount, updateAccount, deleteAccount, calculateAccountBalance, loadGaapTemplate } = useAccounting();
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);

  // Form State
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<AccountCategory>('Assets');
  const [subCategory, setSubCategory] = useState<AccountSubCategory>('Current Assets');
  const [description, setDescription] = useState('');
  const [balance, setBalance] = useState<number>(0);

  const filteredAccounts = accounts.filter(
    (a) =>
      a.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (account?: Account) => {
    if (account) {
      setEditingAccount(account);
      setCode(account.code);
      setName(account.name);
      setCategory(account.category);
      setSubCategory(account.subCategory || 'Current Assets');
      setDescription(account.description);
      setBalance(account.balance);
    } else {
      setEditingAccount(null);
      setCode('');
      setName('');
      setCategory('Assets');
      setSubCategory('Current Assets');
      setDescription('');
      setBalance(0);
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newAccount: Account = {
      id: editingAccount ? editingAccount.id : uuidv4(),
      code,
      name,
      category,
      subCategory,
      description,
      balance,
    };

    if (editingAccount) {
      updateAccount(newAccount);
    } else {
      addAccount(newAccount);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Chart of Accounts</h1>
          <p className="page-subtitle">Manage your accounts and opening balances.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary" onClick={() => setIsConfirmOpen(true)}>
            Load GAAP Template
          </button>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={15} /> Add Account
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="flex items-center gap-3" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
            <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              placeholder="Search by code or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.25rem' }}
            />
          </div>
          <span className="text-sm text-muted">{filteredAccounts.length} accounts</span>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Category</th>
                <th>Type</th>
                <th className="text-right">Current Balance</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAccounts.map((account) => (
                <tr key={account.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--primary-color)', fontSize: '0.875rem' }}>{account.code}</td>
                  <td style={{ fontWeight: 500 }}>{account.name}</td>
                  <td>
                    <span className={`badge badge-${account.category === 'Assets' ? 'primary' : account.category === 'Liabilities' ? 'danger' : account.category === 'Equity' ? 'warning' : account.category === 'Revenue' ? 'success' : 'neutral'}`}>{account.category}</span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>{account.subCategory || '—'}</td>
                  <td className="text-right" style={{ fontWeight: 600 }}>
                    ₱{calculateAccountBalance(account.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td>
                    <div className="flex justify-center gap-2">
                      <button className="icon-btn" onClick={() => handleOpenModal(account)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="icon-btn text-danger" onClick={() => deleteAccount(account.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAccounts.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-secondary">
                    No accounts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '560px' }}>
            <div className="modal-header">
              <div>
                <h2 style={{ fontSize: '1.125rem' }}>{editingAccount ? 'Edit Account' : 'New Account'}</h2>
                <p className="text-xs text-muted mt-1">{editingAccount ? 'Update account details below.' : 'Fill in the details to create a new account.'}</p>
              </div>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
            <form id="acc-form" onSubmit={handleSave}>
              <div className="flex gap-4">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Account Code</label>
                  <input type="text" className="form-control" value={code} onChange={(e) => setCode(e.target.value)} required />
                </div>
                <div className="form-group" style={{ flex: 2 }}>
                  <label className="form-label">Account Name</label>
                  <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Category</label>
                  <select className="form-control" value={category} onChange={(e) => setCategory(e.target.value as AccountCategory)}>
                    <option value="Assets">Assets</option>
                    <option value="Liabilities">Liabilities</option>
                    <option value="Equity">Equity</option>
                    <option value="Revenue">Revenue</option>
                    <option value="Expenses">Expenses</option>
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Sub-Category</label>
                  <select className="form-control" value={subCategory} onChange={(e) => setSubCategory(e.target.value as AccountSubCategory)}>
                    <option value="Current Assets">Current Assets</option>
                    <option value="Non-Current Assets">Non-Current Assets</option>
                    <option value="Current Liabilities">Current Liabilities</option>
                    <option value="Non-Current Liabilities">Non-Current Liabilities</option>
                    <option value="Owner's Capital">Owner's Capital</option>
                    <option value="Withdrawals">Withdrawals</option>
                    <option value="Retained Earnings">Retained Earnings</option>
                    <option value="Sales Revenue">Sales Revenue</option>
                    <option value="Service Revenue">Service Revenue</option>
                    <option value="Operating Expenses">Operating Expenses</option>
                    <option value="Other Expenses">Other Expenses</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <input type="text" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Initial Balance</label>
                <input type="number" className="form-control" value={balance} onChange={(e) => setBalance(Number(e.target.value))} />
              </div>

            </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button type="submit" form="acc-form" className="btn btn-primary">Save Account</button>
            </div>
          </div>
        </div>
      )}
      {isConfirmOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.125rem' }}>Load GAAP Template?</h2>
              <button className="icon-btn" onClick={() => setIsConfirmOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                Are you sure you want to load the standardized IFRS/GAAP Chart of Accounts?
                This will overwrite your existing accounts, transactions, and notes.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsConfirmOpen(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => {
                loadGaapTemplate();
                setIsConfirmOpen(false);
              }}>Overwrite &amp; Load</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartOfAccounts;
