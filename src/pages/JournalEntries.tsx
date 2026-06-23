import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { Plus, X, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import type { JournalEntry, JournalEntryLine } from '../utils/mockData';
import { useLogs } from '../context/LogContext';

const JournalEntries: React.FC = () => {
  const { transactions, accounts, addTransaction } = useAccounting();
  const { logAction } = useLogs();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [particulars, setParticulars] = useState('');
  const [type, setType] = useState<'Operating' | 'Investing' | 'Financing' | 'Non-Cash'>('Operating');
  const [lines, setLines] = useState<JournalEntryLine[]>([
    { accountId: '', debit: 0, credit: 0 },
    { accountId: '', debit: 0, credit: 0 },
  ]);

  const totalDebit = lines.reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
  const totalCredit = lines.reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
  const isBalanced = totalDebit > 0 && totalDebit === totalCredit;
  const isValid = isBalanced && description.trim() !== '' && lines.every(l => l.accountId !== '');

  const handleAddLine = () => {
    setLines([...lines, { accountId: '', debit: 0, credit: 0 }]);
  };

  const handleRemoveLine = (index: number) => {
    if (lines.length <= 2) return; // Minimum 2 lines
    const newLines = [...lines];
    newLines.splice(index, 1);
    setLines(newLines);
  };

  const handleLineChange = (index: number, field: keyof JournalEntryLine, value: any) => {
    const newLines = [...lines];
    const val = field === 'debit' || field === 'credit' ? Number(value) : value;
    newLines[index] = { ...newLines[index], [field]: val };
    
    // Auto-zero the other column
    if (field === 'debit' && val > 0) newLines[index].credit = 0;
    if (field === 'credit' && val > 0) newLines[index].debit = 0;

    setLines(newLines);
  };

  const handleSave = () => {
    if (!isValid) return;

    const generatedRef = referenceNo.trim() !== '' ? referenceNo : `JV-${date.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newEntry: JournalEntry = {
      id: uuidv4(),
      date,
      description,
      referenceNo: generatedRef,
      particulars,
      type,
      lines: lines.map(l => ({ ...l, debit: Number(l.debit), credit: Number(l.credit) }))
    };

    addTransaction(newEntry);
    logAction('Created Journal Entry', `Ref: ${generatedRef} | Amount: ₱${totalDebit.toLocaleString()}`);
    
    // Reset and close
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
    setReferenceNo('');
    setParticulars('');
    setLines([
      { accountId: '', debit: 0, credit: 0 },
      { accountId: '', debit: 0, credit: 0 },
    ]);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Journal Entries</h1>
          <p className="page-subtitle">{transactions.length} entries recorded. Double-entry bookkeeping enforced.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={15} /> New Entry
        </button>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Ref No.</th>
              <th>Description / Particulars</th>
              <th>Type</th>
              <th>Details</th>
              <th className="text-right">Total Debit</th>
              <th className="text-right">Total Credit</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice().reverse().map(tx => {
              const tDebit = tx.lines.reduce((s, l) => s + l.debit, 0);
              const tCredit = tx.lines.reduce((s, l) => s + l.credit, 0);

              return (
                <tr key={tx.id}>
                  <td>{tx.date}</td>
                  <td>{tx.description}</td>
                  <td><span className="badge" style={{ backgroundColor: 'var(--bg-tertiary)' }}>{tx.type}</span></td>
                  <td>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem' }}>
                      {tx.lines.map((line, idx) => {
                        const acc = accounts.find(a => a.id === line.accountId);
                        return (
                          <li key={idx} className="flex justify-between" style={{ minWidth: '200px' }}>
                            <span style={{ paddingLeft: line.credit > 0 ? '1rem' : '0' }}>
                              {acc?.code} - {acc?.name}
                            </span>
                            <span className="text-muted">
                              {line.debit > 0 ? `₱${line.debit.toLocaleString()}` : ''}
                              {line.credit > 0 ? `₱${line.credit.toLocaleString()}` : ''}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                  <td className="text-right">₱{tDebit.toLocaleString()}</td>
                  <td className="text-right">₱{tCredit.toLocaleString()}</td>
                </tr>
              );
            })}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center text-muted">No journal entries found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal" style={{ width: '800px', maxWidth: '95vw' }}>
            <div className="modal-header">
              <h2>New Journal Entry</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Ref No. <span style={{fontSize: '0.75rem', fontWeight: 'normal'}}>(Auto if blank)</span></label>
                  <input type="text" className="form-control" placeholder="e.g. JV-001" value={referenceNo} onChange={e => setReferenceNo(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <input type="text" className="form-control" placeholder="Short Memo" value={description} onChange={e => setDescription(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select className="form-control" value={type} onChange={e => setType(e.target.value as any)}>
                    <option value="Operating">Operating</option>
                    <option value="Investing">Investing</option>
                    <option value="Financing">Financing</option>
                    <option value="Non-Cash">Non-Cash</option>
                  </select>
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Particulars / Explanation</label>
                <textarea className="form-control" placeholder="Detailed explanation of the transaction..." rows={2} value={particulars} onChange={e => setParticulars(e.target.value)} style={{ resize: 'vertical', width: '100%' }} />
              </div>

              <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-secondary)', padding: '1rem' }}>
                <table className="table" style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ width: '40%' }}>Account</th>
                      <th style={{ width: '25%' }} className="text-right">Debit</th>
                      <th style={{ width: '25%' }} className="text-right">Credit</th>
                      <th style={{ width: '10%' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line, idx) => (
                      <tr key={idx}>
                        <td>
                          <select className="form-control" value={line.accountId} onChange={e => handleLineChange(idx, 'accountId', e.target.value)}>
                            <option value="">Select Account...</option>
                            {accounts.map(acc => (
                              <option key={acc.id} value={acc.id}>{acc.code} - {acc.name}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input type="number" className="form-control text-right" placeholder="0" min="0" value={line.debit || ''} onChange={e => handleLineChange(idx, 'debit', e.target.value)} />
                        </td>
                        <td>
                          <input type="number" className="form-control text-right" placeholder="0" min="0" value={line.credit || ''} onChange={e => handleLineChange(idx, 'credit', e.target.value)} />
                        </td>
                        <td className="text-center">
                          {lines.length > 2 && (
                            <button className="icon-btn" style={{ color: 'var(--danger-color)' }} onClick={() => handleRemoveLine(idx)}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>
                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={handleAddLine}>
                          <Plus size={14} /> Add Line
                        </button>
                      </td>
                      <td className="text-right" style={{ fontWeight: 600, color: totalDebit !== totalCredit ? 'var(--danger-color)' : 'var(--text-primary)' }}>
                        ₱{totalDebit.toLocaleString()}
                      </td>
                      <td className="text-right" style={{ fontWeight: 600, color: totalDebit !== totalCredit ? 'var(--danger-color)' : 'var(--text-primary)' }}>
                        ₱{totalCredit.toLocaleString()}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              
              {!isBalanced && totalDebit > 0 && (
                <div style={{ color: 'var(--danger-color)', fontSize: '0.875rem', marginBottom: '1rem', textAlign: 'right' }}>
                  Debits and Credits must balance. Difference: ₱{Math.abs(totalDebit - totalCredit).toLocaleString()}
                </div>
              )}

            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={!isValid}>Save Entry</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntries;
