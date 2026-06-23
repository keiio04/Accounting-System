import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { useCompany } from '../context/CompanyContext';
import { Download, Plus, Trash2 } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { v4 as uuidv4 } from 'uuid';

const FinancialStatements: React.FC = () => {
  const { accounts, notes, addNote, deleteNote, transactions, calculateAccountBalance } = useAccounting();
  const { activeCompany } = useCompany();
  const [activeTab, setActiveTab] = useState<'BS' | 'IS' | 'CF' | 'EQ' | 'Notes'>('BS');
  const reportRef = React.useRef<HTMLDivElement>(null);

  // --- Calculations ---
  const getCategoryBalance = (category: string, subCategory?: string) => {
    return accounts
      .filter(a => a.category === category && (!subCategory || a.subCategory === subCategory))
      .reduce((sum, account) => sum + calculateAccountBalance(account.id), 0);
  };

  // Balance Sheet
  const currentAssets = getCategoryBalance('Assets', 'Current Assets');
  const nonCurrentAssets = getCategoryBalance('Assets', 'Non-Current Assets');
  const totalAssets = currentAssets + nonCurrentAssets;

  const currentLiabilities = getCategoryBalance('Liabilities', 'Current Liabilities');
  const nonCurrentLiabilities = getCategoryBalance('Liabilities', 'Non-Current Liabilities');
  const totalLiabilities = currentLiabilities + nonCurrentLiabilities;

  // Income Statement
  const totalRevenue = getCategoryBalance('Revenue');
  const totalExpenses = getCategoryBalance('Expenses');
  const netIncome = totalRevenue - totalExpenses;

  // Changes in Equity
  const ownersCapital = getCategoryBalance('Equity', "Owner's Capital");
  const withdrawals = getCategoryBalance('Equity', 'Withdrawals');
  const retainedEarnings = getCategoryBalance('Equity', 'Retained Earnings');
  const endingEquity = ownersCapital + netIncome + withdrawals + retainedEarnings;

  const totalLiabilitiesAndEquity = totalLiabilities + endingEquity;

  // Cash Flows — aggregate across all lines in each transaction
  const sumLinesForType = (type: string, field: 'debit' | 'credit') =>
    transactions
      .filter(t => t.type === type)
      .reduce((total, tx) => total + tx.lines.reduce((s, l) => s + l[field], 0), 0);

  const operatingCashIn  = sumLinesForType('Operating', 'debit');
  const operatingCashOut = sumLinesForType('Operating', 'credit');
  const netOperatingCash = operatingCashIn - operatingCashOut;

  const investingCashIn  = sumLinesForType('Investing', 'debit');
  const investingCashOut = sumLinesForType('Investing', 'credit');
  const netInvestingCash = investingCashIn - investingCashOut;

  const financingCashIn  = sumLinesForType('Financing', 'debit');
  const financingCashOut = sumLinesForType('Financing', 'credit');
  const netFinancingCash = financingCashIn - financingCashOut;

  const netCashFlow = netOperatingCash + netInvestingCash + netFinancingCash;

  // Notes Form State
  const [newNoteNumber, setNewNoteNumber] = useState('');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteDesc, setNewNoteDesc] = useState('');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteNumber || !newNoteTitle || !newNoteDesc) return;
    
    addNote({
      id: uuidv4(),
      number: newNoteNumber,
      title: newNoteTitle,
      description: newNoteDesc,
      dateCreated: new Date().toISOString()
    });
    setNewNoteNumber('');
    setNewNoteTitle('');
    setNewNoteDesc('');
  };

  const handleExportPDF = () => {
    if (reportRef.current) {
      const opt: any = {
        margin: 1,
        filename: `${activeTab}-statement.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      html2pdf().set(opt).from(reportRef.current).save();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Financial Statements</h1>
        <button className="btn btn-secondary" onClick={handleExportPDF}>
          <Download size={16} /> Export PDF
        </button>
      </div>

      <div className="flex gap-2 mb-4" style={{ overflowX: 'auto' }}>
        <button className={`btn ${activeTab === 'BS' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('BS')}>Balance Sheet</button>
        <button className={`btn ${activeTab === 'IS' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('IS')}>Income Statement</button>
        <button className={`btn ${activeTab === 'EQ' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('EQ')}>Changes in Equity</button>
        <button className={`btn ${activeTab === 'CF' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('CF')}>Cash Flows</button>
        <button className={`btn ${activeTab === 'Notes' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('Notes')}>Notes</button>
      </div>

      <div className="card" ref={reportRef} style={{ backgroundColor: 'white', color: 'black' }}>
        {/* BALANCE SHEET */}
        {activeTab === 'BS' && (
          <div>
            <div className="text-center mb-4">
              <h2>{activeCompany?.name || 'Company Name'}</h2>
              <h3>Statement of Financial Position</h3>
              <p className="text-secondary" style={{ fontWeight: 500 }}>As of December 31, {new Date().getFullYear()}</p>
            </div>
            
            <table className="table" style={{ color: 'black', border: 'none' }}>
              <tbody>
                <tr><td colSpan={2}><strong>ASSETS</strong></td></tr>
                <tr><td colSpan={2} style={{ paddingLeft: '2rem' }}><strong>Current Assets</strong></td></tr>
                {accounts.filter(a => a.subCategory === 'Current Assets' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '3rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr><td style={{ paddingLeft: '2rem' }}><strong>Total Current Assets</strong></td><td className="text-right"><strong>₱{currentAssets.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>
                
                <tr><td colSpan={2} style={{ paddingLeft: '2rem', paddingTop: '1rem' }}><strong>Non-Current Assets</strong></td></tr>
                {accounts.filter(a => a.subCategory === 'Non-Current Assets' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '3rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr><td style={{ paddingLeft: '2rem' }}><strong>Total Non-Current Assets</strong></td><td className="text-right"><strong>₱{nonCurrentAssets.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>
                
                <tr style={{ borderTop: '2px solid black' }}>
                  <td><strong>TOTAL ASSETS</strong></td>
                  <td className="text-right" style={{ borderBottom: '3px double black' }}><strong>₱{totalAssets.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>

                <tr><td colSpan={2} style={{ paddingTop: '2rem' }}><strong>LIABILITIES AND EQUITY</strong></td></tr>
                <tr><td colSpan={2} style={{ paddingLeft: '2rem' }}><strong>Current Liabilities</strong></td></tr>
                {accounts.filter(a => a.subCategory === 'Current Liabilities' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '3rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr><td style={{ paddingLeft: '2rem' }}><strong>Total Current Liabilities</strong></td><td className="text-right"><strong>₱{currentLiabilities.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>
                
                <tr><td colSpan={2} style={{ paddingLeft: '2rem', paddingTop: '1rem' }}><strong>Non-Current Liabilities</strong></td></tr>
                {accounts.filter(a => a.subCategory === 'Non-Current Liabilities' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '3rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr><td style={{ paddingLeft: '2rem' }}><strong>Total Non-Current Liabilities</strong></td><td className="text-right"><strong>₱{nonCurrentLiabilities.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>
                
                <tr><td style={{ paddingLeft: '2rem', paddingTop: '1rem' }}><strong>Total Liabilities</strong></td><td className="text-right"><strong>₱{totalLiabilities.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr><td colSpan={2} style={{ paddingLeft: '2rem', paddingTop: '1rem' }}><strong>Equity</strong></td></tr>
                {ownersCapital !== 0 && <tr><td style={{ paddingLeft: '3rem' }}>Owner's Capital</td><td className="text-right">₱{ownersCapital.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {retainedEarnings !== 0 && <tr><td style={{ paddingLeft: '3rem' }}>Retained Earnings</td><td className="text-right">₱{retainedEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {netIncome !== 0 && <tr><td style={{ paddingLeft: '3rem' }}>Net Income</td><td className="text-right">₱{netIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {withdrawals !== 0 && <tr><td style={{ paddingLeft: '3rem' }}>Less: Withdrawals</td><td className="text-right">₱{Math.abs(withdrawals).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                <tr><td style={{ paddingLeft: '2rem' }}><strong>Total Equity</strong></td><td className="text-right"><strong>₱{endingEquity.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr style={{ borderTop: '2px solid black' }}>
                  <td><strong>TOTAL LIABILITIES AND EQUITY</strong></td>
                  <td className="text-right" style={{ borderBottom: '3px double black' }}><strong>₱{totalLiabilitiesAndEquity.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* INCOME STATEMENT */}
        {activeTab === 'IS' && (
          <div>
            <div className="text-center mb-4">
              <h2>{activeCompany?.name || 'Company Name'}</h2>
              <h3>Statement of Financial Performance</h3>
              <p className="text-secondary" style={{ fontWeight: 500 }}>For the Calendar Year Ended December 31, {new Date().getFullYear()}</p>
            </div>
            
            <table className="table" style={{ color: 'black', border: 'none' }}>
              <tbody>
                <tr><td colSpan={2}><strong>REVENUE</strong></td></tr>
                {accounts.filter(a => a.category === 'Revenue' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '2rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr><td style={{ paddingLeft: '1rem' }}><strong>Total Revenue</strong></td><td className="text-right"><strong>₱{totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr><td colSpan={2} style={{ paddingTop: '2rem' }}><strong>EXPENSES</strong></td></tr>
                {accounts.filter(a => a.category === 'Expenses' && calculateAccountBalance(a.id) !== 0).map(a => (
                  <tr key={a.id}><td style={{ paddingLeft: '2rem' }}>{a.name}</td><td className="text-right">₱{calculateAccountBalance(a.id).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                ))}
                <tr style={{ borderBottom: '1px solid black' }}>
                  <td style={{ paddingLeft: '1rem' }}><strong>Total Expenses</strong></td><td className="text-right"><strong>₱{totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>

                <tr>
                  <td><strong>NET INCOME (LOSS)</strong></td>
                  <td className="text-right" style={{ borderBottom: '3px double black' }}><strong>₱{netIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* STATEMENT OF CHANGES IN EQUITY */}
        {activeTab === 'EQ' && (
          <div>
             <div className="text-center mb-4">
              <h2>{activeCompany?.name || 'Company Name'}</h2>
              <h3>Statement of Changes in Equity</h3>
              <p className="text-secondary" style={{ fontWeight: 500 }}>For the Calendar Year Ended December 31, {new Date().getFullYear()}</p>
            </div>
            <table className="table" style={{ color: 'black', border: 'none' }}>
              <tbody>
                <tr><td>Beginning Balance</td><td className="text-right">₱0.00</td></tr>
                {ownersCapital !== 0 && <tr><td>Additional Capital Investments</td><td className="text-right">₱{ownersCapital.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {retainedEarnings !== 0 && <tr><td>Opening Retained Earnings</td><td className="text-right">₱{retainedEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {netIncome !== 0 && <tr><td>Net Income for the Period</td><td className="text-right">₱{netIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                {withdrawals !== 0 && <tr><td>Less: Withdrawals / Treasury Stock Purchases</td><td className="text-right" style={{ borderBottom: '1px solid black' }}>₱{Math.abs(withdrawals).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>}
                <tr style={{ borderTop: '1px solid black' }}>
                  <td><strong>ENDING OWNERS\' EQUITY</strong></td>
                  <td className="text-right" style={{ borderBottom: '3px double black' }}><strong>₱{endingEquity.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* STATEMENT OF CASH FLOWS */}
        {activeTab === 'CF' && (
          <div>
            <div className="text-center mb-4">
              <h2>{activeCompany?.name || 'Company Name'}</h2>
              <h3>Statement of Cash Flows</h3>
              <p className="text-secondary" style={{ fontWeight: 500 }}>For the Calendar Year Ended December 31, {new Date().getFullYear()}</p>
            </div>
            
            <table className="table" style={{ color: 'black', border: 'none' }}>
              <tbody>
                <tr><td colSpan={2}><strong>OPERATING ACTIVITIES</strong></td></tr>
                <tr><td style={{ paddingLeft: '2rem' }}>Cash Received from Customers</td><td className="text-right">₱{operatingCashIn.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                <tr><td style={{ paddingLeft: '2rem' }}>Cash Paid for Expenses</td><td className="text-right">(₱{operatingCashOut.toLocaleString(undefined, { minimumFractionDigits: 2 })})</td></tr>
                <tr><td style={{ paddingLeft: '1rem' }}><strong>Net Cash from Operating Activities</strong></td><td className="text-right"><strong>₱{netOperatingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr><td colSpan={2} style={{ paddingTop: '1rem' }}><strong>INVESTING ACTIVITIES</strong></td></tr>
                <tr><td style={{ paddingLeft: '2rem' }}>Cash Paid for Assets</td><td className="text-right">(₱{investingCashOut.toLocaleString(undefined, { minimumFractionDigits: 2 })})</td></tr>
                <tr><td style={{ paddingLeft: '1rem' }}><strong>Net Cash from Investing Activities</strong></td><td className="text-right"><strong>₱{netInvestingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr><td colSpan={2} style={{ paddingTop: '1rem' }}><strong>FINANCING ACTIVITIES</strong></td></tr>
                <tr><td style={{ paddingLeft: '2rem' }}>Cash Received from Investments/Loans</td><td className="text-right">₱{financingCashIn.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td></tr>
                <tr><td style={{ paddingLeft: '2rem' }}>Cash Paid for Withdrawals/Loans</td><td className="text-right">(₱{financingCashOut.toLocaleString(undefined, { minimumFractionDigits: 2 })})</td></tr>
                <tr><td style={{ paddingLeft: '1rem' }}><strong>Net Cash from Financing Activities</strong></td><td className="text-right"><strong>₱{netFinancingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td></tr>

                <tr style={{ borderTop: '2px solid black' }}>
                  <td><strong>NET INCREASE (DECREASE) IN CASH</strong></td>
                  <td className="text-right" style={{ borderBottom: '3px double black' }}><strong>₱{netCashFlow.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* NOTES TO FINANCIAL STATEMENTS */}
        {activeTab === 'Notes' && (
          <div>
            <div className="text-center mb-4">
              <h2>{activeCompany?.name || 'Company Name'}</h2>
              <h3>Notes to Financial Statements</h3>
              <p className="text-secondary" style={{ fontWeight: 500 }}>For the Calendar Year Ended December 31, {new Date().getFullYear()}</p>
            </div>

            <div className="mb-4">
              {notes.map(note => (
                <div key={note.id} className="mb-4" style={{ paddingBottom: '1rem', borderBottom: '1px solid #dee2e6' }}>
                  <div className="flex justify-between items-start">
                    <h4>Note {note.number} - {note.title}</h4>
                    <button className="icon-btn text-danger" onClick={() => deleteNote(note.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="mt-2 text-secondary">{note.description}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddNote} className="card bg-primary mt-4" data-html2canvas-ignore="true">
              <h4>Add New Note</h4>
              <div className="flex gap-4 mt-2">
                <div className="form-group" style={{ width: '100px' }}>
                  <label className="form-label">Number</label>
                  <input type="text" className="form-control" value={newNoteNumber} onChange={e => setNewNoteNumber(e.target.value)} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Title</label>
                  <input type="text" className="form-control" value={newNoteTitle} onChange={e => setNewNoteTitle(e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" value={newNoteDesc} onChange={e => setNewNoteDesc(e.target.value)} rows={3} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary mt-2">
                <Plus size={16} /> Add Note
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinancialStatements;
