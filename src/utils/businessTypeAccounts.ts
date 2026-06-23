import { v4 as uuidv4 } from 'uuid';
import type { Account } from './mockData';

export type BusinessType = 'Service' | 'Merchandising' | 'Manufacturing';

// ─────────────────────────────────────────────
// SERVICE BUSINESS — basic service firm accounts
// ─────────────────────────────────────────────
export const getServiceAccounts = (): Account[] => [
  // ASSETS
  { id: uuidv4(), code: '1-100', name: 'Cash on Hand', category: 'Assets', subCategory: 'Current Assets', description: 'Cash available on premises', balance: 0 },
  { id: uuidv4(), code: '1-101', name: 'Cash in Bank', category: 'Assets', subCategory: 'Current Assets', description: 'Cash deposited in bank', balance: 0 },
  { id: uuidv4(), code: '1-110', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Amounts due from clients', balance: 0 },
  { id: uuidv4(), code: '1-120', name: 'Notes Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Formal written promises to receive', balance: 0 },
  { id: uuidv4(), code: '1-130', name: 'Prepaid Expenses', category: 'Assets', subCategory: 'Current Assets', description: 'Expenses paid in advance', balance: 0 },
  { id: uuidv4(), code: '1-140', name: 'Office Supplies', category: 'Assets', subCategory: 'Current Assets', description: 'Unused office supplies on hand', balance: 0 },
  { id: uuidv4(), code: '1-200', name: 'Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Computers, printers, office equipment', balance: 0 },
  { id: uuidv4(), code: '1-201', name: 'Accumulated Depreciation — Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset: depreciation on office equipment', balance: 0 },
  { id: uuidv4(), code: '1-210', name: 'Furniture and Fixtures', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Office furniture and built-in fixtures', balance: 0 },
  { id: uuidv4(), code: '1-211', name: 'Accumulated Depreciation — Furniture and Fixtures', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset: depreciation on furniture', balance: 0 },
  { id: uuidv4(), code: '1-220', name: 'Service Vehicle', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Vehicles used for service delivery', balance: 0 },
  { id: uuidv4(), code: '1-221', name: 'Accumulated Depreciation — Service Vehicle', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset: depreciation on vehicles', balance: 0 },

  // LIABILITIES
  { id: uuidv4(), code: '2-100', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Amounts owed to suppliers/vendors', balance: 0 },
  { id: uuidv4(), code: '2-110', name: 'Notes Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Short-term notes payable', balance: 0 },
  { id: uuidv4(), code: '2-120', name: 'Accrued Expenses Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Expenses incurred but not yet paid', balance: 0 },
  { id: uuidv4(), code: '2-130', name: 'Unearned Revenue', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Advance payments received from clients', balance: 0 },
  { id: uuidv4(), code: '2-140', name: 'SSS / PhilHealth / Pag-IBIG Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Government contributions payable', balance: 0 },
  { id: uuidv4(), code: '2-150', name: 'Income Tax Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Estimated income tax owed', balance: 0 },
  { id: uuidv4(), code: '2-200', name: 'Long-term Notes Payable', category: 'Liabilities', subCategory: 'Non-Current Liabilities', description: 'Notes payable due beyond one year', balance: 0 },

  // EQUITY
  { id: uuidv4(), code: '3-100', name: "Owner's Capital", category: 'Equity', subCategory: "Owner's Capital", description: 'Initial and additional investments by owner', balance: 0 },
  { id: uuidv4(), code: '3-200', name: "Owner's Withdrawals", category: 'Equity', subCategory: 'Withdrawals', description: 'Drawings by owner for personal use', balance: 0 },
  { id: uuidv4(), code: '3-300', name: 'Retained Earnings', category: 'Equity', subCategory: 'Retained Earnings', description: 'Accumulated earnings retained in the business', balance: 0 },

  // REVENUE
  { id: uuidv4(), code: '4-100', name: 'Service Revenue', category: 'Revenue', subCategory: 'Service Revenue', description: 'Revenue earned from rendering services', balance: 0 },
  { id: uuidv4(), code: '4-110', name: 'Professional Fees', category: 'Revenue', subCategory: 'Service Revenue', description: 'Fees for professional services rendered', balance: 0 },
  { id: uuidv4(), code: '4-900', name: 'Other Income', category: 'Revenue', subCategory: 'Service Revenue', description: 'Miscellaneous income', balance: 0 },

  // EXPENSES
  { id: uuidv4(), code: '5-100', name: 'Salaries and Wages Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Salaries paid to employees', balance: 0 },
  { id: uuidv4(), code: '5-110', name: 'Rent Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Monthly office/space rental', balance: 0 },
  { id: uuidv4(), code: '5-120', name: 'Utilities Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Electricity, water, internet', balance: 0 },
  { id: uuidv4(), code: '5-130', name: 'Office Supplies Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Office supplies used up', balance: 0 },
  { id: uuidv4(), code: '5-140', name: 'Depreciation Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Depreciation on property and equipment', balance: 0 },
  { id: uuidv4(), code: '5-150', name: 'Insurance Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Business insurance premiums', balance: 0 },
  { id: uuidv4(), code: '5-160', name: 'Advertising Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Marketing and advertising costs', balance: 0 },
  { id: uuidv4(), code: '5-170', name: 'Communication Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Phone, internet, postage', balance: 0 },
  { id: uuidv4(), code: '5-180', name: 'Transportation Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Fuel and transport costs', balance: 0 },
  { id: uuidv4(), code: '5-190', name: 'SSS / PhilHealth / Pag-IBIG Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Employer share of government contributions', balance: 0 },
  { id: uuidv4(), code: '5-900', name: 'Miscellaneous Expense', category: 'Expenses', subCategory: 'Other Expenses', description: 'Small/sundry expenses', balance: 0 },
];

// ────────────────────────────────────────────────────────────────
// MERCHANDISING BUSINESS — buy-and-sell, includes inventory accounts
// ────────────────────────────────────────────────────────────────
export const getMerchandisingAccounts = (): Account[] => [
  // ASSETS
  { id: uuidv4(), code: '1-100', name: 'Cash on Hand', category: 'Assets', subCategory: 'Current Assets', description: 'Cash available on premises', balance: 0 },
  { id: uuidv4(), code: '1-101', name: 'Cash in Bank', category: 'Assets', subCategory: 'Current Assets', description: 'Cash deposited in bank', balance: 0 },
  { id: uuidv4(), code: '1-110', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Amounts due from customers', balance: 0 },
  { id: uuidv4(), code: '1-120', name: 'Notes Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Written promises to receive payment', balance: 0 },
  { id: uuidv4(), code: '1-130', name: 'Merchandise Inventory', category: 'Assets', subCategory: 'Current Assets', description: 'Goods available for sale', balance: 0 },
  { id: uuidv4(), code: '1-140', name: 'Prepaid Expenses', category: 'Assets', subCategory: 'Current Assets', description: 'Expenses paid in advance', balance: 0 },
  { id: uuidv4(), code: '1-150', name: 'Office Supplies', category: 'Assets', subCategory: 'Current Assets', description: 'Unused office supplies on hand', balance: 0 },
  { id: uuidv4(), code: '1-160', name: 'Store Supplies', category: 'Assets', subCategory: 'Current Assets', description: 'Unused store/selling supplies', balance: 0 },
  { id: uuidv4(), code: '1-200', name: 'Store Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Cash registers, display units', balance: 0 },
  { id: uuidv4(), code: '1-201', name: 'Accumulated Depreciation — Store Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for store equipment', balance: 0 },
  { id: uuidv4(), code: '1-210', name: 'Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Computers and office machinery', balance: 0 },
  { id: uuidv4(), code: '1-211', name: 'Accumulated Depreciation — Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for office equipment', balance: 0 },
  { id: uuidv4(), code: '1-220', name: 'Delivery Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Vehicles used for delivery', balance: 0 },
  { id: uuidv4(), code: '1-221', name: 'Accumulated Depreciation — Delivery Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for delivery equipment', balance: 0 },

  // LIABILITIES
  { id: uuidv4(), code: '2-100', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Amounts owed to suppliers', balance: 0 },
  { id: uuidv4(), code: '2-110', name: 'Notes Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Short-term written debt obligations', balance: 0 },
  { id: uuidv4(), code: '2-120', name: 'Accrued Expenses Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Expenses incurred but unpaid', balance: 0 },
  { id: uuidv4(), code: '2-130', name: 'Unearned Revenue', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Advance payments received', balance: 0 },
  { id: uuidv4(), code: '2-140', name: 'SSS / PhilHealth / Pag-IBIG Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Government contributions owed', balance: 0 },
  { id: uuidv4(), code: '2-150', name: 'Income Tax Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Income tax owed', balance: 0 },
  { id: uuidv4(), code: '2-200', name: 'Long-term Notes Payable', category: 'Liabilities', subCategory: 'Non-Current Liabilities', description: 'Debt due in more than one year', balance: 0 },

  // EQUITY
  { id: uuidv4(), code: '3-100', name: "Owner's Capital", category: 'Equity', subCategory: "Owner's Capital", description: 'Owner investment in the business', balance: 0 },
  { id: uuidv4(), code: '3-200', name: "Owner's Withdrawals", category: 'Equity', subCategory: 'Withdrawals', description: 'Drawings by owner', balance: 0 },
  { id: uuidv4(), code: '3-300', name: 'Retained Earnings', category: 'Equity', subCategory: 'Retained Earnings', description: 'Accumulated earnings retained', balance: 0 },

  // REVENUE
  { id: uuidv4(), code: '4-100', name: 'Sales', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Revenue from selling merchandise', balance: 0 },
  { id: uuidv4(), code: '4-110', name: 'Sales Returns and Allowances', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Contra-revenue: goods returned by customers', balance: 0 },
  { id: uuidv4(), code: '4-120', name: 'Sales Discounts', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Contra-revenue: discounts given to customers', balance: 0 },
  { id: uuidv4(), code: '4-900', name: 'Other Income', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Miscellaneous income', balance: 0 },

  // COST OF GOODS
  { id: uuidv4(), code: '5-100', name: 'Purchases', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Cost of merchandise purchased', balance: 0 },
  { id: uuidv4(), code: '5-110', name: 'Purchase Returns and Allowances', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Contra: goods returned to suppliers', balance: 0 },
  { id: uuidv4(), code: '5-120', name: 'Purchase Discounts', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Contra: discounts received from suppliers', balance: 0 },
  { id: uuidv4(), code: '5-130', name: 'Freight-in', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Transportation cost on purchases', balance: 0 },
  { id: uuidv4(), code: '5-140', name: 'Cost of Goods Sold', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Cost of merchandise sold to customers', balance: 0 },

  // OPERATING EXPENSES
  { id: uuidv4(), code: '5-200', name: 'Salaries and Wages Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Salaries of all employees', balance: 0 },
  { id: uuidv4(), code: '5-210', name: 'Rent Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Store and office rental', balance: 0 },
  { id: uuidv4(), code: '5-220', name: 'Utilities Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Electricity, water, internet', balance: 0 },
  { id: uuidv4(), code: '5-230', name: 'Depreciation Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Depreciation on all fixed assets', balance: 0 },
  { id: uuidv4(), code: '5-240', name: 'Advertising and Promotion Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Marketing and promotions', balance: 0 },
  { id: uuidv4(), code: '5-250', name: 'Store Supplies Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Store supplies used', balance: 0 },
  { id: uuidv4(), code: '5-260', name: 'Office Supplies Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Office supplies used', balance: 0 },
  { id: uuidv4(), code: '5-270', name: 'Insurance Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Insurance premiums expensed', balance: 0 },
  { id: uuidv4(), code: '5-280', name: 'Transportation and Delivery Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Delivery and freight-out costs', balance: 0 },
  { id: uuidv4(), code: '5-290', name: 'SSS / PhilHealth / Pag-IBIG Expense', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Employer government contributions', balance: 0 },
  { id: uuidv4(), code: '5-900', name: 'Miscellaneous Expense', category: 'Expenses', subCategory: 'Other Expenses', description: 'Sundry and miscellaneous expenses', balance: 0 },
];

// ─────────────────────────────────────────────────────────────────────────────
// MANUFACTURING BUSINESS — includes raw materials, WIP, finished goods, overhead
// ─────────────────────────────────────────────────────────────────────────────
export const getManufacturingAccounts = (): Account[] => [
  // ASSETS
  { id: uuidv4(), code: '1-100', name: 'Cash on Hand', category: 'Assets', subCategory: 'Current Assets', description: 'Cash available on premises', balance: 0 },
  { id: uuidv4(), code: '1-101', name: 'Cash in Bank', category: 'Assets', subCategory: 'Current Assets', description: 'Cash deposited in bank', balance: 0 },
  { id: uuidv4(), code: '1-110', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', description: 'Amounts due from customers', balance: 0 },
  { id: uuidv4(), code: '1-120', name: 'Raw Materials Inventory', category: 'Assets', subCategory: 'Current Assets', description: 'Materials to be used in production', balance: 0 },
  { id: uuidv4(), code: '1-130', name: 'Work in Process Inventory', category: 'Assets', subCategory: 'Current Assets', description: 'Partially completed units in production', balance: 0 },
  { id: uuidv4(), code: '1-140', name: 'Finished Goods Inventory', category: 'Assets', subCategory: 'Current Assets', description: 'Completed units ready for sale', balance: 0 },
  { id: uuidv4(), code: '1-150', name: 'Factory Supplies', category: 'Assets', subCategory: 'Current Assets', description: 'Supplies used on the factory floor', balance: 0 },
  { id: uuidv4(), code: '1-160', name: 'Prepaid Expenses', category: 'Assets', subCategory: 'Current Assets', description: 'Expenses paid in advance', balance: 0 },
  { id: uuidv4(), code: '1-200', name: 'Factory Land', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Land where the factory is located', balance: 0 },
  { id: uuidv4(), code: '1-210', name: 'Factory Building', category: 'Assets', subCategory: 'Non-Current Assets', description: 'The manufacturing plant building', balance: 0 },
  { id: uuidv4(), code: '1-211', name: 'Accumulated Depreciation — Factory Building', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for factory building', balance: 0 },
  { id: uuidv4(), code: '1-220', name: 'Factory Machinery and Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Production equipment and machinery', balance: 0 },
  { id: uuidv4(), code: '1-221', name: 'Accumulated Depreciation — Machinery', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for machinery', balance: 0 },
  { id: uuidv4(), code: '1-230', name: 'Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Computers, printers etc.', balance: 0 },
  { id: uuidv4(), code: '1-231', name: 'Accumulated Depreciation — Office Equipment', category: 'Assets', subCategory: 'Non-Current Assets', description: 'Contra-asset for office equipment', balance: 0 },

  // LIABILITIES
  { id: uuidv4(), code: '2-100', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Amounts owed to suppliers', balance: 0 },
  { id: uuidv4(), code: '2-110', name: 'Accrued Factory Payroll', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Unpaid wages of factory workers', balance: 0 },
  { id: uuidv4(), code: '2-120', name: 'Accrued Expenses Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Other accrued expenses', balance: 0 },
  { id: uuidv4(), code: '2-130', name: 'SSS / PhilHealth / Pag-IBIG Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Government contributions owed', balance: 0 },
  { id: uuidv4(), code: '2-140', name: 'Income Tax Payable', category: 'Liabilities', subCategory: 'Current Liabilities', description: 'Income tax owed', balance: 0 },
  { id: uuidv4(), code: '2-200', name: 'Notes Payable — Long-term', category: 'Liabilities', subCategory: 'Non-Current Liabilities', description: 'Long-term debt obligations', balance: 0 },
  { id: uuidv4(), code: '2-210', name: 'Mortgage Payable', category: 'Liabilities', subCategory: 'Non-Current Liabilities', description: 'Factory building mortgage', balance: 0 },

  // EQUITY
  { id: uuidv4(), code: '3-100', name: "Owner's Capital", category: 'Equity', subCategory: "Owner's Capital", description: 'Owner investment in the business', balance: 0 },
  { id: uuidv4(), code: '3-200', name: "Owner's Withdrawals", category: 'Equity', subCategory: 'Withdrawals', description: 'Drawings by owner', balance: 0 },
  { id: uuidv4(), code: '3-300', name: 'Retained Earnings', category: 'Equity', subCategory: 'Retained Earnings', description: 'Accumulated earnings retained', balance: 0 },

  // REVENUE
  { id: uuidv4(), code: '4-100', name: 'Sales', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Revenue from selling manufactured products', balance: 0 },
  { id: uuidv4(), code: '4-110', name: 'Sales Returns and Allowances', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Contra: goods returned by customers', balance: 0 },
  { id: uuidv4(), code: '4-120', name: 'Sales Discounts', category: 'Revenue', subCategory: 'Sales Revenue', description: 'Contra: discounts to customers', balance: 0 },

  // COST OF GOODS MANUFACTURED / SOLD
  { id: uuidv4(), code: '5-100', name: 'Raw Materials Purchases', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Cost of raw materials bought', balance: 0 },
  { id: uuidv4(), code: '5-110', name: 'Direct Labor', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Wages of workers directly on production', balance: 0 },
  { id: uuidv4(), code: '5-120', name: 'Factory Overhead — Indirect Labor', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Wages of indirect factory workers', balance: 0 },
  { id: uuidv4(), code: '5-130', name: 'Factory Overhead — Depreciation', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Depreciation of factory assets', balance: 0 },
  { id: uuidv4(), code: '5-140', name: 'Factory Overhead — Utilities', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Factory electricity, water, gas', balance: 0 },
  { id: uuidv4(), code: '5-150', name: 'Factory Overhead — Supplies', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Factory supplies used', balance: 0 },
  { id: uuidv4(), code: '5-160', name: 'Factory Overhead — Insurance', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Insurance on factory assets', balance: 0 },
  { id: uuidv4(), code: '5-170', name: 'Cost of Goods Sold', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Total cost of goods manufactured and sold', balance: 0 },

  // OPERATING EXPENSES
  { id: uuidv4(), code: '5-200', name: 'Selling Expenses — Salaries', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Sales staff salaries', balance: 0 },
  { id: uuidv4(), code: '5-210', name: 'Selling Expenses — Advertising', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Advertising and promotions', balance: 0 },
  { id: uuidv4(), code: '5-220', name: 'Selling Expenses — Delivery', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Delivery costs to customers', balance: 0 },
  { id: uuidv4(), code: '5-300', name: 'Admin Expenses — Salaries', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Administrative salaries', balance: 0 },
  { id: uuidv4(), code: '5-310', name: 'Admin Expenses — Office Supplies', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Office supplies consumed', balance: 0 },
  { id: uuidv4(), code: '5-320', name: 'Admin Expenses — Depreciation', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Depreciation on admin assets', balance: 0 },
  { id: uuidv4(), code: '5-330', name: 'Admin Expenses — Utilities', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Office utilities', balance: 0 },
  { id: uuidv4(), code: '5-340', name: 'Admin Expenses — Rent', category: 'Expenses', subCategory: 'Operating Expenses', description: 'Admin office rent', balance: 0 },
  { id: uuidv4(), code: '5-900', name: 'Miscellaneous Expense', category: 'Expenses', subCategory: 'Other Expenses', description: 'Other miscellaneous expenses', balance: 0 },
];

// ─── Helper: get accounts by business type ────────────────────────────────
export const getAccountsByBusinessType = (type: BusinessType): Account[] => {
  switch (type) {
    case 'Service': return getServiceAccounts();
    case 'Merchandising': return getMerchandisingAccounts();
    case 'Manufacturing': return getManufacturingAccounts();
  }
};
