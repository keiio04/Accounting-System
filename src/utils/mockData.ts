import { v4 as uuidv4 } from 'uuid';

export type AccountCategory = 'Assets' | 'Liabilities' | 'Equity' | 'Revenue' | 'Expenses';
export type AccountSubCategory = 'Current Assets' | 'Non-Current Assets' | 'Current Liabilities' | 'Non-Current Liabilities' | "Owner's Capital" | 'Withdrawals' | 'Retained Earnings' | 'Sales Revenue' | 'Service Revenue' | 'Operating Expenses' | 'Other Expenses';

export interface Account {
  id: string;
  code: string;
  name: string;
  category: AccountCategory;
  subCategory?: AccountSubCategory;
  description: string;
  balance: number; // For MVP, we might keep it simple or calculate from transactions
}

export interface JournalEntryLine {
  accountId: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  type: 'Operating' | 'Investing' | 'Financing' | 'Non-Cash';
  particulars?: string;
  referenceNo?: string;
  lines: JournalEntryLine[];
}

export interface Note {
  id: string;
  number: string;
  title: string;
  description: string;
  dateCreated: string;
}

export const mockAccounts: Account[] = [
  // Assets
  { id: uuidv4(), code: '1000', name: 'Cash', category: 'Assets', subCategory: 'Current Assets', description: 'Cash on hand and in banks', balance: 50000 },
  { id: uuidv4(), code: '1200', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Money owed by customers', balance: 15000 },
  { id: uuidv4(), code: '1500', name: 'Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Long-term equipment', balance: 25000 },
  
  // Liabilities
  { id: uuidv4(), code: '2000', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Money owed to suppliers', balance: 10000 },
  { id: uuidv4(), code: '2500', name: 'Bank Loan', category: 'Liabilities', subCategory: 'Non-Current Liabilities', description: 'Long-term bank loan', balance: 20000 },
  
  // Equity
  { id: uuidv4(), code: '3000', name: "Owner's Capital", category: 'Equity', subCategory: "Owner's Capital", description: 'Initial investments by owner', balance: 60000 },
  { id: uuidv4(), code: '3100', name: 'Owner Withdrawals', category: 'Equity', subCategory: 'Withdrawals', description: 'Withdrawals by owner', balance: -5000 },
  
  // Revenue
  { id: uuidv4(), code: '4000', name: 'Service Revenue', category: 'Revenue', subCategory: 'Service Revenue', description: 'Revenue from services rendered', balance: 40000 },
  { id: uuidv4(), code: '4100', name: 'Sales Revenue', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Revenue from product sales', balance: 20000 },
  
  // Expenses
  { id: uuidv4(), code: '5000', name: 'Salaries Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Employee salaries', balance: 15000 },
  { id: uuidv4(), code: '5100', name: 'Rent Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Office rent', balance: 8000 },
  { id: uuidv4(), code: '5200', name: 'Utilities Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Electricity and water', balance: 2000 },
];

export const mockNotes: Note[] = [
  { id: uuidv4(), number: '1', title: 'Basis of Presentation', description: 'These financial statements are prepared on an accrual basis.', dateCreated: new Date().toISOString() },
  { id: uuidv4(), number: '2', title: 'Equipment Depreciation', description: 'Equipment is depreciated over a 5-year useful life using the straight-line method.', dateCreated: new Date().toISOString() }
];

export const mockTransactions: JournalEntry[] = [
  // To make cash flows and trial balance realistic, we can just use the account balances for MVP or generate initial transactions.
  // For the MVP MVP, we will rely primarily on Account Balances directly as specified: "Each account should contain: Current Balance".
  // However, for the Statement of Cash Flows we need some transaction data. 
  { 
    id: uuidv4(), date: '2026-06-01', description: 'Initial Investment', type: 'Financing',
    lines: [
      { accountId: mockAccounts[0].id, debit: 60000, credit: 0 },
      { accountId: mockAccounts[5].id, debit: 0, credit: 60000 }
    ]
  },
  { 
    id: uuidv4(), date: '2026-06-05', description: 'Purchased Equipment', type: 'Investing',
    lines: [
      { accountId: mockAccounts[2].id, debit: 25000, credit: 0 },
      { accountId: mockAccounts[0].id, debit: 0, credit: 25000 }
    ]
  },
  { 
    id: uuidv4(), date: '2026-06-10', description: 'Service Revenue', type: 'Operating',
    lines: [
      { accountId: mockAccounts[0].id, debit: 20000, credit: 0 },
      { accountId: mockAccounts[7].id, debit: 0, credit: 20000 }
    ]
  },
  { 
    id: uuidv4(), date: '2026-06-15', description: 'Paid Rent', type: 'Operating',
    lines: [
      { accountId: mockAccounts[10].id, debit: 8000, credit: 0 },
      { accountId: mockAccounts[0].id, debit: 0, credit: 8000 }
    ]
  },
  { 
    id: uuidv4(), date: '2026-06-20', description: 'Paid Salaries', type: 'Operating',
    lines: [
      { accountId: mockAccounts[9].id, debit: 15000, credit: 0 },
      { accountId: mockAccounts[0].id, debit: 0, credit: 15000 }
    ]
  },
];
