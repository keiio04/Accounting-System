import React, { useState, useMemo } from 'react';
import { useAccounting } from '../context/AccountingContext';
import type { Account } from '../utils/mockData';

const GeneralLedger: React.FC = () => {
  const { accounts, transactions } = useAccounting();
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');

  const displayedLedgers = useMemo(() => {
    const getLedgerForAccount = (account: Account) => {
      let runningBalance = account.balance;
      const entries: { date: string; description: string; ref: string; debit: number; credit: number; balance: number }[] = [];
      
      entries.push({
        date: '-',
        description: 'Opening Balance',
        ref: '-',
        debit: 0,
        credit: 0,
        balance: runningBalance
      });

      const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      let hasActivity = false;

      sortedTransactions.forEach(tx => {
        tx.lines.forEach(line => {
          if (line.accountId === account.id) {
            hasActivity = true;
            if (account.category === 'Assets' || account.category === 'Expenses') {
              runningBalance += line.debit;
              runningBalance -= line.credit;
            } else {
              runningBalance += line.credit;
              runningBalance -= line.debit;
            }

            entries.push({
              date: tx.date,
              description: tx.description,
              ref: tx.referenceNo || tx.id.substring(0, 8),
              debit: line.debit,
              credit: line.credit,
              balance: runningBalance
            });
          }
        });
      });

      return { account, entries, hasActivity };
    };

    if (selectedAccountId) {
      const acc = accounts.find(a => a.id === selectedAccountId);
      if (acc) return [getLedgerForAccount(acc)];
      return [];
    }

    // If no account is selected, show ALL accounts that have activity or a non-zero opening balance
    return accounts
      .map(acc => getLedgerForAccount(acc))
      .filter(ledger => ledger.hasActivity || ledger.account.balance !== 0);

  }, [accounts, transactions, selectedAccountId]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>General Ledger</h1>
      </div>

      <div className="card mb-4">
        <div className="form-group" style={{ maxWidth: '400px' }}>
          <label>Filter by Account</label>
          <select 
            className="form-control" 
            value={selectedAccountId} 
            onChange={e => setSelectedAccountId(e.target.value)}
          >
            <option value="">-- All Accounts with Entries --</option>
            {accounts.map(acc => (
              <option key={acc.id} value={acc.id}>{acc.code} - {acc.name}</option>
            ))}
          </select>
        </div>
      </div>

      {displayedLedgers.length > 0 ? (
        displayedLedgers.map((ledger) => (
          <div key={ledger.account.id} className="card mb-4" style={{ padding: 0 }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px 12px 0 0' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{ledger.account.code} - {ledger.account.name}</h2>
              <div className="text-muted" style={{ fontSize: '0.875rem' }}>
                Category: {ledger.account.category} {ledger.account.subCategory ? `> ${ledger.account.subCategory}` : ''}
              </div>
            </div>
            <table className="table" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Ref</th>
                  <th className="text-right">Debit</th>
                  <th className="text-right">Credit</th>
                  <th className="text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {ledger.entries.map((entry, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx === 0 ? 'var(--bg-tertiary)' : 'transparent', fontWeight: idx === 0 ? 600 : 400 }}>
                    <td>{entry.date}</td>
                    <td>{entry.description}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{entry.ref}</td>
                    <td className="text-right">{entry.debit > 0 ? `₱${entry.debit.toLocaleString()}` : ''}</td>
                    <td className="text-right">{entry.credit > 0 ? `₱${entry.credit.toLocaleString()}` : ''}</td>
                    <td className="text-right">₱{entry.balance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p className="text-muted">No journal entries found in the ledger yet.</p>
        </div>
      )}
    </div>
  );
};

export default GeneralLedger;
