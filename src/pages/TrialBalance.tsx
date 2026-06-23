import React, { useRef, useMemo } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { useCompany } from '../context/CompanyContext';
import { Download } from 'lucide-react';
import html2pdf from 'html2pdf.js';

const TrialBalance: React.FC = () => {
  const { accounts, calculateAccountBalance } = useAccounting();
  const { activeCompany } = useCompany();
  const reportRef = useRef<HTMLDivElement>(null);

  const trialBalanceData = useMemo(() => {
    let totalDebit = 0;
    let totalCredit = 0;

    const data = accounts.map(account => {
      const bal = calculateAccountBalance(account.id);
      let debit = 0;
      let credit = 0;

      if (account.category === 'Assets' || account.category === 'Expenses') {
        if (bal >= 0) {
          debit = bal;
        } else {
          credit = Math.abs(bal);
        }
      } else {
        if (bal >= 0) {
          credit = bal;
        } else {
          debit = Math.abs(bal);
        }
      }

      totalDebit += debit;
      totalCredit += credit;

      return { ...account, debit, credit };
    }).filter(acc => acc.debit > 0 || acc.credit > 0 || acc.balance !== 0);

    return { data, totalDebit, totalCredit, isBalanced: totalDebit === totalCredit };
  }, [accounts, calculateAccountBalance]);

  const { data, totalDebit, totalCredit, isBalanced } = trialBalanceData;

  const handleExportPDF = () => {
    if (reportRef.current) {
      const opt: any = {
        margin: 1,
        filename: 'trial-balance.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      html2pdf().set(opt).from(reportRef.current).save();
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Trial Balance</h1>
          <p className="page-subtitle">Verify that total debits equal total credits across all accounts.</p>
        </div>
        <button className="btn btn-secondary" onClick={handleExportPDF}>
          <Download size={15} /> Export PDF
        </button>
      </div>

      {!isBalanced && (
        <div className="card" style={{ backgroundColor: 'var(--danger-bg)', color: 'var(--danger-color)', marginBottom: '1rem', border: '1px solid var(--danger-color)' }}>
          <strong>Warning:</strong> Trial Balance is not balanced. Difference: ₱{Math.abs(totalDebit - totalCredit).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </div>
      )}

      {isBalanced && totalDebit > 0 && (
        <div className="card" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success-color)', marginBottom: '1rem', border: '1px solid var(--success-color)' }}>
          <strong>Success:</strong> Trial Balance is balanced. Total: ₱{totalDebit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </div>
      )}

      <div className="card" ref={reportRef}>
        <div className="text-center" style={{ marginBottom: '2rem' }}>
          <h2>{activeCompany?.name || 'Company Name'}</h2>
          <h3>Trial Balance</h3>
          <p className="text-muted" style={{ fontWeight: 500 }}>As of December 31, {new Date().getFullYear()}</p>
        </div>

        {data.length === 0 ? (
          <div className="text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
            <p>Your Trial Balance is empty.</p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Add some Journal Entries to see your account balances here.</p>
          </div>
        ) : (
          <table className="table" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th>Account Code</th>
                <th>Account Name</th>
                <th className="text-right">Debit</th>
                <th className="text-right">Credit</th>
              </tr>
            </thead>
            <tbody>
              {data.map((account) => (
                <tr key={account.id}>
                  <td>{account.code}</td>
                  <td>{account.name}</td>
                  <td className="text-right">{account.debit > 0 ? `₱${account.debit.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : ''}</td>
                  <td className="text-right">{account.credit > 0 ? `₱${account.credit.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : ''}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid var(--border-color)', fontWeight: 'bold' }}>
                <td colSpan={2} className="text-right">Totals:</td>
                <td className="text-right" style={{ borderBottom: '4px double var(--border-color)' }}>
                  ₱{totalDebit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="text-right" style={{ borderBottom: '4px double var(--border-color)' }}>
                  ₱{totalCredit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
};

export default TrialBalance;
