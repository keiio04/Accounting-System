import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';
import { CompanyProvider, useCompany } from './context/CompanyContext';
import { AccountingProvider } from './context/AccountingContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import ChartOfAccounts from './pages/ChartOfAccounts';
import TrialBalance from './pages/TrialBalance';
import FinancialStatements from './pages/FinancialStatements';
import JournalEntries from './pages/JournalEntries';
import GeneralLedger from './pages/GeneralLedger';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';
import CompanySetup from './pages/CompanySetup';
import { LogProvider } from './context/LogContext';
import UserManagement from './pages/UserManagement';
import ActivityLogs from './pages/ActivityLogs';
import AdminLayout from './components/AdminLayout';

const Placeholder = ({ title }: { title: string }) => (
  <div className="card text-center" style={{ padding: '3rem' }}>
    <h2 className="text-muted">{title} Module</h2>
    <p>This module is currently under construction for the MVP.</p>
  </div>
);

const CompanyGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeCompany } = useCompany();
  const location = useLocation();
  if (!activeCompany && location.pathname !== '/company-setup') {
    return <Navigate to="/company-setup" replace />;
  }
  return <>{children}</>;
};

// Guards all app routes — redirects to /login if not authenticated
const ProtectedApp = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <CompanyProvider>
      <CompanyGuard>
        <AccountingProvider>
          <LogProvider>
            <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="company-setup" element={<CompanySetup />} />
              <Route path="accounts" element={<ChartOfAccounts />} />
              <Route path="journal" element={<JournalEntries />} />
          <Route path="ledger" element={<GeneralLedger />} />
          <Route path="trial-balance" element={<TrialBalance />} />
          <Route path="statements" element={<FinancialStatements />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* Dedicated Admin Panel Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="logs" element={<ActivityLogs />} />
        </Route>
            </Routes>
          </LogProvider>
        </AccountingProvider>
      </CompanyGuard>
    </CompanyProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route path="/*" element={<ProtectedApp />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
