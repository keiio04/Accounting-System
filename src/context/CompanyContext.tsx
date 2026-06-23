import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { BusinessType } from '../utils/businessTypeAccounts';

export interface Company {
  id: string;
  name: string;
  address: string;
  businessType: BusinessType;
  fiscalYearEnd: string; // 'December 31'
  createdAt: string;
}

interface CompanyContextType {
  companies: Company[];
  activeCompany: Company | null;
  addCompany: (data: Omit<Company, 'id' | 'createdAt'>) => Company;
  updateCompany: (company: Company) => void;
  deleteCompany: (id: string) => void;
  switchCompany: (id: string) => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

const LS_COMPANIES = 'ais_companies';
const LS_ACTIVE    = 'ais_active_company';

const readCompanies = (): Company[] => {
  try { return JSON.parse(localStorage.getItem(LS_COMPANIES) || '[]'); }
  catch { return []; }
};

const writeCompanies = (list: Company[]) =>
  localStorage.setItem(LS_COMPANIES, JSON.stringify(list));

const readActiveId = (): string | null =>
  localStorage.getItem(LS_ACTIVE);

const writeActiveId = (id: string) =>
  localStorage.setItem(LS_ACTIVE, id);

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>(readCompanies);
  const [activeCompanyId, setActiveCompanyId] = useState<string | null>(readActiveId);

  const activeCompany = companies.find(c => c.id === activeCompanyId) ?? null;

  const addCompany = useCallback((data: Omit<Company, 'id' | 'createdAt'>): Company => {
    const newCompany: Company = { ...data, id: uuidv4(), createdAt: new Date().toISOString() };
    const updated = [...companies, newCompany];
    setCompanies(updated);
    writeCompanies(updated);
    // Auto-activate if first company
    if (updated.length === 1) {
      setActiveCompanyId(newCompany.id);
      writeActiveId(newCompany.id);
    }
    return newCompany;
  }, [companies]);

  const updateCompany = useCallback((company: Company) => {
    const updated = companies.map(c => c.id === company.id ? company : c);
    setCompanies(updated);
    writeCompanies(updated);
  }, [companies]);

  const deleteCompany = useCallback((id: string) => {
    const updated = companies.filter(c => c.id !== id);
    setCompanies(updated);
    writeCompanies(updated);
    // Clean up company data from localStorage
    localStorage.removeItem(`ais_accounts_${id}`);
    localStorage.removeItem(`ais_transactions_${id}`);
    localStorage.removeItem(`ais_notes_${id}`);
    // Switch active if deleted company was active
    if (activeCompanyId === id) {
      const next = updated[0]?.id ?? null;
      setActiveCompanyId(next);
      if (next) writeActiveId(next);
      else localStorage.removeItem(LS_ACTIVE);
    }
  }, [companies, activeCompanyId]);

  const switchCompany = useCallback((id: string) => {
    setActiveCompanyId(id);
    writeActiveId(id);
  }, []);

  return (
    <CompanyContext.Provider value={{
      companies, activeCompany,
      addCompany, updateCompany, deleteCompany, switchCompany,
    }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  const ctx = useContext(CompanyContext);
  if (!ctx) throw new Error('useCompany must be used inside CompanyProvider');
  return ctx;
};
