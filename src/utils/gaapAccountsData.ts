import { v4 as uuidv4 } from 'uuid';
import type { Account } from './mockData';

export const getGaapAccounts = (): Account[] => [
  // --- Assets ---
  {
    id: uuidv4(),
    code: '1',
    name: 'Assets',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'GAAP General Asset Category',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.1',
    name: 'Cash, Cash Equivalents and Investments',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Cash, Cash Equivalents and Investments',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.1.1',
    name: 'Cash and Cash Equivalents',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Cash on hand and bank deposits',
    balance: 15000
  },
  {
    id: uuidv4(),
    code: '1.1.2',
    name: 'Investments',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Short-term investments',
    balance: 10000
  },
  {
    id: uuidv4(),
    code: '1.2',
    name: 'Receivables and Contracts',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Receivables and contracts from customers',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.2.1',
    name: 'Accounts, Notes and Loans Receivable',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Trade receivables and notes',
    balance: 5000
  },
  {
    id: uuidv4(),
    code: '1.2.2',
    name: 'Contracts With Customers',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Contract assets',
    balance: 3000
  },
  {
    id: uuidv4(),
    code: '1.2.3',
    name: 'Nontrade and Other Receivables',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Nontrade receivables',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.3',
    name: 'Inventory',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Stock inventory',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.3.1',
    name: 'Merchandise',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Finished goods inventory',
    balance: 6000
  },
  {
    id: uuidv4(),
    code: '1.3.2',
    name: 'Raw Material, Parts and Supplies',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Raw materials',
    balance: 4000
  },
  {
    id: uuidv4(),
    code: '1.3.3',
    name: 'Work in Process',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Partially completed inventory',
    balance: 2000
  },
  {
    id: uuidv4(),
    code: '1.3.4',
    name: 'Finished Goods',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Completed products for sale',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.3.5',
    name: 'Other Inventory',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Other inventory items',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.4',
    name: 'Accruals and Additional Assets',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Accrued items and prepayments',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.4.1',
    name: 'Prepaid Expense',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Advance payments for expenses',
    balance: 2000
  },
  {
    id: uuidv4(),
    code: '1.4.2',
    name: 'Accrued Income',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Earned but unbilled income',
    balance: 1000
  },
  {
    id: uuidv4(),
    code: '1.4.3',
    name: 'Additional Assets',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Additional current assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.5',
    name: 'Property, Plant and Equipment',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Fixed assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.5.1',
    name: 'Land and Land Improvements',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Owned land assets',
    balance: 15000
  },
  {
    id: uuidv4(),
    code: '1.5.2',
    name: 'Buildings, Structures and Improvements',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Buildings and improvements',
    balance: 20000
  },
  {
    id: uuidv4(),
    code: '1.5.3',
    name: 'Machinery and Equipment',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Industrial machinery and tooling',
    balance: 7000
  },
  {
    id: uuidv4(),
    code: '1.5.4',
    name: 'Furniture and Fixtures',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Office furniture and fittings',
    balance: 3000
  },
  {
    id: uuidv4(),
    code: '1.5.5',
    name: 'Right of Use Assets (PP&E)',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'ROU assets classified in PP&E',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.5.6',
    name: 'Additional Property, Plant and Equipment',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Other fixed assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.5.7',
    name: 'Construction in Progress',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'CIP assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6',
    name: 'Intangible Assets Excluding Goodwill',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Identifiable intangibles',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.1',
    name: 'Intellectual Property',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Patents, trademarks, IPs',
    balance: 5000
  },
  {
    id: uuidv4(),
    code: '1.6.2',
    name: 'Computer Software',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Licensed enterprise software',
    balance: 3000
  },
  {
    id: uuidv4(),
    code: '1.6.3',
    name: 'Trade and Distribution Assets',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Distribution and trading rights',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.4',
    name: 'Contracts and Rights',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Contractual rights',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.5',
    name: 'Right of Use Assets (Intangible)',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Right of use intangible assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.6',
    name: 'Crypto Assets',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Cryptocurrencies and digital tokens',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.7',
    name: 'Additional Intangible Assets',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Other intangible assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.6.8',
    name: 'Acquisition in Progress',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Acquisitions of intangibles in progress',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '1.7',
    name: 'Goodwill',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Unidentifiable intangible asset from M&A',
    balance: 5000
  },

  // --- Liabilities ---
  {
    id: uuidv4(),
    code: '2',
    name: 'Liabilities',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'GAAP General Liability Category',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.1',
    name: 'Payables',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Outstanding short term payables',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.1.1',
    name: 'Trade Payables',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Payables to suppliers',
    balance: 8000
  },
  {
    id: uuidv4(),
    code: '2.1.2',
    name: 'Interest Payable',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Accrued interest payable',
    balance: 2000
  },
  {
    id: uuidv4(),
    code: '2.1.3',
    name: 'Dividends Payable',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Declared dividends payable',
    balance: 2000
  },
  {
    id: uuidv4(),
    code: '2.1.4',
    name: 'Other Payables',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Other accrued payables',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.2',
    name: 'Accruals, Deferrals and Additional Liabilities',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Deferred items and accruals',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.2.1',
    name: 'Accrued Expenses',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Accrued operating expenses',
    balance: 4000
  },
  {
    id: uuidv4(),
    code: '2.2.2',
    name: 'Deferred Revenue and Refund Liabilities',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Unearned revenue',
    balance: 2000
  },
  {
    id: uuidv4(),
    code: '2.2.3',
    name: 'Taxes Other Than Payroll',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Corporate and local taxes payable',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.2.4',
    name: 'Additional Liabilities',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Other short term liabilities',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.3',
    name: 'Financial Liabilities',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Long term financial debts',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.3.1',
    name: 'Notes Payable',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Notes payable (long term)',
    balance: 10000
  },
  {
    id: uuidv4(),
    code: '2.3.2',
    name: 'Loans Payable',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Long term bank loans',
    balance: 20000
  },
  {
    id: uuidv4(),
    code: '2.3.3',
    name: 'Bonds',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Corporate bonds issued',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.3.4',
    name: 'Other Debts and Liabilities',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Other long term debts',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.3.5',
    name: 'Lease Obligations',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Long term lease obligations',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.3.6',
    name: 'Derivative Liabilities',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Derivative financial liabilities',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.4',
    name: 'Commitments and Contingencies',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Contingent obligations',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.4.1',
    name: 'Customer Related Contingencies',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Warranty or customer contingencies',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.4.2',
    name: 'Litigation and Regulatory',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Litigation provisions',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.4.3',
    name: 'Additional Obligations',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Other contingencies',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '2.4.4',
    name: 'Commitments',
    category: 'Liabilities',
    subCategory: 'Non-Current Liabilities',
    description: 'Contractual commitments',
    balance: 0
  },

  // --- Equity ---
  {
    id: uuidv4(),
    code: '3',
    name: 'Equity',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'GAAP General Equity Category',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.1',
    name: 'Equity, Attributable to Parent',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Equity of parent entity shareholders',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.1.1',
    name: 'Stockholders Equity at Par',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Common and preferred stock at par value',
    balance: 20000
  },
  {
    id: uuidv4(),
    code: '3.1.2',
    name: 'Additional Paid-in Capital',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Capital received in excess of par',
    balance: 15000
  },
  {
    id: uuidv4(),
    code: '3.2',
    name: 'Retained Earnings (Accumulated Deficit)',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'Accumulated earnings not distributed',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.2.1',
    name: 'Appropriated',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'Retained earnings restricted for specific use',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.2.2',
    name: 'Unappropriated',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'Retained earnings available for distribution',
    balance: 10000
  },
  {
    id: uuidv4(),
    code: '3.2.3',
    name: 'Deficit',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'Accumulated losses',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.2.4',
    name: 'In Suspense',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'Suspense accounts',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.3',
    name: 'Accumulated Other Comprehensive Income',
    category: 'Equity',
    subCategory: 'Retained Earnings',
    description: 'AOCI items',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.4',
    name: 'Other Equity Items',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Other equity changes',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.4.1',
    name: 'ESOP Related Items',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'ESOP components',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.4.2',
    name: 'Stock Receivables',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Receivables for stock options',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.4.3',
    name: 'Treasury Stock',
    category: 'Equity',
    subCategory: 'Withdrawals',
    description: 'Repurchased own shares',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.4.4',
    name: 'Additional Equity Items',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Additional equity elements',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.5',
    name: 'Owners Equity',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Other owners equity types',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.5.1',
    name: "Partner's Capital",
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Partner capital accounts',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.5.2',
    name: "Member's Equity",
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'LLC member equity accounts',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.5.3',
    name: 'Non-share Equity',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Non-share equity components',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '3.6',
    name: 'Non-controlling Minority Interest',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Minority interest in subsidiaries',
    balance: 0
  },

  // --- Revenue ---
  {
    id: uuidv4(),
    code: '4',
    name: 'Revenue',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'GAAP General Revenue Category',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.1',
    name: 'Recognized Point of Time',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Revenue recognized at a point in time',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.1.1',
    name: 'Goods',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Revenue from goods sales',
    balance: 25000
  },
  {
    id: uuidv4(),
    code: '4.1.2',
    name: 'Services',
    category: 'Revenue',
    subCategory: 'Service Revenue',
    description: 'Revenue from spot services',
    balance: 15000
  },
  {
    id: uuidv4(),
    code: '4.2',
    name: 'Recognized Over Time',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Revenue recognized over time',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.2.1',
    name: 'Products and Projects',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Long term contracts revenue',
    balance: 12000
  },
  {
    id: uuidv4(),
    code: '4.2.2',
    name: 'Services',
    category: 'Revenue',
    subCategory: 'Service Revenue',
    description: 'Subscription/recurring service revenue',
    balance: 8000
  },
  {
    id: uuidv4(),
    code: '4.3',
    name: 'Adjustments',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Contra-revenue adjustments',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.3.1',
    name: 'Variable Consideration',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Variable price adjustments',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.3.2',
    name: 'Consideration Paid Payable to Customers',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Discounts, rebates paid to customers',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '4.3.3',
    name: 'Other Adjustments',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Other revenue deductions',
    balance: 0
  },

  // --- Expenses ---
  {
    id: uuidv4(),
    code: '5',
    name: 'Expenses',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'GAAP General Expense Category',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '5.1',
    name: 'Expenses (Classified by Nature)',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Operating expenses classified by nature',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '5.1.1',
    name: 'Material and Merchandise',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Cost of materials consumed',
    balance: 15000
  },
  {
    id: uuidv4(),
    code: '5.1.2',
    name: 'Employee Benefits',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Wages, salaries, benefits',
    balance: 18000
  },
  {
    id: uuidv4(),
    code: '5.1.3',
    name: 'Services',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Purchased professional services',
    balance: 6000
  },
  {
    id: uuidv4(),
    code: '5.1.4',
    name: 'Rent, Depreciation, Amortization and Depletion',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Depreciation and rent costs',
    balance: 8000
  },
  {
    id: uuidv4(),
    code: '5.2',
    name: 'Expenses (Classified by Function)',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Operating expenses classified by function',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '5.2.1',
    name: 'Cost of sales',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'Cost of Goods Sold (COGS)',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '5.2.2',
    name: 'Selling, general and administrative',
    category: 'Expenses',
    subCategory: 'Operating Expenses',
    description: 'SG&A functional expenses',
    balance: 0
  },

  // --- Other Revenue, Expenses, Gains and Losses ---
  {
    id: uuidv4(),
    code: '6',
    name: 'Other Revenue, Expenses, Gains and Losses',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'GAAP Non-operating transactions',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.1',
    name: 'Other Revenue and Expenses',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Non-operating revenue/expenses',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.1.1',
    name: 'Other Revenue',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Non-operating revenues',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.1.2',
    name: 'Other Expenses',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Non-operating expenses',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.2',
    name: 'Gains and Losses',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Unrealized gains or losses',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.3',
    name: 'Taxes Other Than Income and Payroll and Fees',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Excise, licensing, franchise taxes',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '6.4',
    name: 'Income Tax Expense or Benefit',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Corporate income tax expense',
    balance: 0
  },

  // --- Intercompany ---
  {
    id: uuidv4(),
    code: '7',
    name: 'Intercompany and Related Party Accounts',
    category: 'Equity',
    subCategory: "Owner's Capital",
    description: 'Intercompany transactions and balances',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.1',
    name: 'Intercompany and Related Party Assets',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Intercompany debit balances',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.1.1',
    name: 'Intercompany balances eliminated in consolidation',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Eliminations (assets)',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.1.2',
    name: 'Related party balances reported or disclosed',
    category: 'Assets',
    subCategory: 'Current Assets',
    description: 'Disclosed related party assets',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.1.3',
    name: 'Intercompany investments',
    category: 'Assets',
    subCategory: 'Non-Current Assets',
    description: 'Long term intercompany holdings',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.2',
    name: 'Intercompany and Related Party Liabilities',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Intercompany credit balances',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.2.1',
    name: 'Intercompany balances eliminated in consolidation',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Eliminations (liabilities)',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.2.2',
    name: 'Related party balances reported or disclosed',
    category: 'Liabilities',
    subCategory: 'Current Liabilities',
    description: 'Disclosed related party liabilities',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.3',
    name: 'Intercompany and Related Party Income and Expense',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Non-operating intercompany P&L',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.3.1',
    name: 'Intercompany and Related Party Income',
    category: 'Revenue',
    subCategory: 'Sales Revenue',
    description: 'Intercompany income transactions',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.3.2',
    name: 'Intercompany and Related Party Expenses',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Intercompany expense transactions',
    balance: 0
  },
  {
    id: uuidv4(),
    code: '7.3.3',
    name: 'Income loss from equity method investments',
    category: 'Expenses',
    subCategory: 'Other Expenses',
    description: 'Equity method investment P&L',
    balance: 0
  }
];
