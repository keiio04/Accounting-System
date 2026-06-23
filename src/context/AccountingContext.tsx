import React, { createContext, useContext } from 'react';
import { mockAccounts } from '../utils/mockData';
import type { Account, Note, JournalEntry } from '../utils/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getAccountsByBusinessType } from '../utils/businessTypeAccounts';
import { useCompany } from './CompanyContext';
import { v4 as uuidv4 } from 'uuid';

interface AccountingContextType {
  accounts: Account[];
  addAccount: (account: Account) => void;
  updateAccount: (account: Account) => void;
  deleteAccount: (id: string) => void;
  
  notes: Note[];
  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  deleteNote: (id: string) => void;

  transactions: JournalEntry[];
  addTransaction: (tx: JournalEntry) => void;
  calculateAccountBalance: (accountId: string) => number;
  loadGaapTemplate: () => void;
}

const AccountingContext = createContext<AccountingContextType | undefined>(undefined);

export const AccountingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeCompany } = useCompany();
  const cid = activeCompany ? `_${activeCompany.id}` : '_default';
  
  const initialAccounts = activeCompany 
    ? getAccountsByBusinessType(activeCompany.businessType)
    : mockAccounts;

  const [accounts, setAccounts] = useLocalStorage<Account[]>(`ais_accounts${cid}`, initialAccounts);
  const [notes, setNotes] = useLocalStorage<Note[]>(`ais_notes${cid}`, []);
  const [transactions, setTransactions] = useLocalStorage<JournalEntry[]>(`ais_transactions${cid}`, []);

  const addAccount = (account: Account) => setAccounts([...accounts, account]);
  const updateAccount = (account: Account) => setAccounts(accounts.map(a => a.id === account.id ? account : a));
  const deleteAccount = (id: string) => setAccounts(accounts.filter(a => a.id !== id));

  const addNote = (note: Note) => setNotes([...notes, note]);
  const updateNote = (note: Note) => setNotes(notes.map(n => n.id === note.id ? note : n));
  const deleteNote = (id: string) => setNotes(notes.filter(n => n.id !== id));

  const addTransaction = (tx: JournalEntry) => setTransactions([...transactions, tx]);

  const loadGaapTemplate = () => {
    if (activeCompany) {
      setAccounts(getAccountsByBusinessType(activeCompany.businessType));
    } else {
      setAccounts(mockAccounts);
    }
    setTransactions([]);
    setNotes([
      { id: uuidv4(), number: '1', title: 'Basis of Presentation', description: 'These financial statements are prepared on an accrual basis in accordance with IFRS/GAAP standards.', dateCreated: new Date().toISOString() },
      { id: uuidv4(), number: '2', title: 'Property, Plant & Equipment', description: 'Property, plant, and equipment are stated at cost less accumulated depreciation.', dateCreated: new Date().toISOString() }
    ]);
  };

  const calculateAccountBalance = (accountId: string): number => {
    const account = accounts.find(a => a.id === accountId);
    if (!account) return 0;

    let balance = 0;
    // For MVP, if we want to rely solely on transactions, balance starts at 0.
    // If we want to use the account.balance as a starting point, we add it here.
    // Let's use account.balance as the starting opening balance.
    balance += account.balance;

    transactions.forEach(tx => {
      tx.lines.forEach(line => {
        if (line.accountId === accountId) {
          // Normal Balance Rules:
          // Assets & Expenses increase with Debits (+) and decrease with Credits (-)
          // Liabilities, Equity, & Revenue increase with Credits (+) and decrease with Debits (-)
          if (account.category === 'Assets' || account.category === 'Expenses') {
            balance += line.debit;
            balance -= line.credit;
          } else {
            balance += line.credit;
            balance -= line.debit;
          }
        }
      });
    });

    return balance;
  };

  return (
    <AccountingContext.Provider value={{
      accounts, addAccount, updateAccount, deleteAccount,
      notes, addNote, updateNote, deleteNote,
      transactions, addTransaction, calculateAccountBalance,
      loadGaapTemplate
    }}>
      {children}
    </AccountingContext.Provider>
  );
};

export const useAccounting = () => {
  const context = useContext(AccountingContext);
  if (context === undefined) {
    throw new Error('useAccounting must be used within an AccountingProvider');
  }
  return context;
};
