import React, { useMemo } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { useCompany } from '../context/CompanyContext';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
  AreaChart, Area
} from 'recharts';
import {
  Wallet, TrendingUp, TrendingDown, DollarSign, Activity,
  BookOpen, Scale, FileText, ArrowUpRight, ArrowDownRight, Plus
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const fmt = (n: number) =>
  '₱' + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Dashboard: React.FC = () => {
  const { accounts, transactions, calculateAccountBalance } = useAccounting();
  const { activeCompany } = useCompany();
  const navigate = useNavigate();

  const get = (cat: string) =>
    accounts.filter(a => a.category === cat).reduce((s, a) => s + calculateAccountBalance(a.id), 0);

  const totalAssets      = get('Assets');
  const totalLiabilities = get('Liabilities');
  const totalEquity      = get('Equity');
  const totalRevenue     = get('Revenue');
  const totalExpenses    = get('Expenses');
  const netIncome        = totalRevenue - totalExpenses;
  const cashBalance      = accounts
    .filter(a => a.name.toLowerCase().includes('cash'))
    .reduce((sum, a) => sum + calculateAccountBalance(a.id), 0);

  // Revenue vs Expenses chart data
  const revenueExpenseData = [{ name: 'Current Period', Revenue: totalRevenue, Expenses: totalExpenses, 'Net Income': netIncome }];

  // Asset distribution
  const assetData = accounts
    .filter(a => a.category === 'Assets' && calculateAccountBalance(a.id) > 0)
    .map(a => ({ name: a.name, value: calculateAccountBalance(a.id) }));

  // Monthly cash flow from transactions
  const cashFlowData = useMemo(() => {
    const map: Record<string, { name: string; In: number; Out: number }> = {};
    transactions.forEach(tx => {
      const month = new Date(tx.date).toLocaleString('default', { month: 'short', year: '2-digit' });
      if (!map[month]) map[month] = { name: month, In: 0, Out: 0 };
      tx.lines.forEach(l => { map[month].In += l.debit; map[month].Out += l.credit; });
    });
    const data = Object.values(map);
    if (data.length === 0) {
      return [
        { name: 'Apr \'26', In: 40000, Out: 24000 },
        { name: 'May \'26', In: 30000, Out: 18000 },
        { name: 'Jun \'26', In: cashBalance + 43000, Out: 43000 },
      ];
    }
    return data;
  }, [transactions, cashBalance]);

  // Recent transactions
  const recent = [...transactions].reverse().slice(0, 5);

  const metrics = [
    { label: 'Total Assets',      value: totalAssets,      icon: <Wallet size={18} />,       color: '#3b82f6', bgColor: '#eff6ff', change: '+12.5%', up: true },
    { label: 'Total Liabilities', value: totalLiabilities, icon: <Activity size={18} />,     color: '#ef4444', bgColor: '#fef2f2', change: '+2.1%',  up: false },
    { label: 'Owner\'s Equity',   value: totalEquity,      icon: <DollarSign size={18} />,   color: '#8b5cf6', bgColor: '#f5f3ff', change: '+8.3%',  up: true },
    { label: 'Total Revenue',     value: totalRevenue,     icon: <TrendingUp size={18} />,   color: '#10b981', bgColor: '#f0fdf4', change: '+18.2%', up: true },
    { label: 'Total Expenses',    value: totalExpenses,    icon: <TrendingDown size={18} />, color: '#f59e0b', bgColor: '#fffbeb', change: '+5.4%',  up: false },
    { label: 'Net Income',        value: netIncome,        icon: <TrendingUp size={18} />,   color: netIncome >= 0 ? '#10b981' : '#ef4444', bgColor: netIncome >= 0 ? '#f0fdf4' : '#fef2f2', change: netIncome >= 0 ? '+22.4%' : '-10%', up: netIncome >= 0 },
    { label: 'Cash Balance',      value: cashBalance,      icon: <Wallet size={18} />,       color: '#06b6d4', bgColor: '#ecfeff', change: '+4.1%',  up: true },
  ];

  const quickLinks = [
    { label: 'New Journal Entry',      icon: <Plus size={15} />,      path: '/journal',        color: '#3b82f6' },
    { label: 'View Trial Balance',     icon: <Scale size={15} />,     path: '/trial-balance',  color: '#10b981' },
    { label: 'Financial Statements',   icon: <FileText size={15} />,  path: '/statements',     color: '#8b5cf6' },
    { label: 'Chart of Accounts',      icon: <BookOpen size={15} />,  path: '/accounts',       color: '#f59e0b' },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's the financial overview for <strong>{activeCompany?.name || 'your company'}</strong> for {new Date().toLocaleDateString('en-PH', { month: 'long', year: 'numeric' })}.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/journal')}>
          <Plus size={16} /> New Journal Entry
        </button>
      </div>

      {/* Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        {metrics.map(m => (
          <div className="metric-card" key={m.label}>
            <div className="metric-card-header">
              <span className="metric-card-label">{m.label}</span>
              <div className="metric-card-icon" style={{ backgroundColor: m.bgColor }}>
                <span style={{ color: m.color }}>{m.icon}</span>
              </div>
            </div>
            <div className="metric-card-value">{fmt(m.value)}</div>
            <div className="metric-card-sub">
              {m.up ? <ArrowUpRight size={14} className="up" /> : <ArrowDownRight size={14} className="down" />}
              <span className={m.up ? 'up' : 'down'}>{m.change}</span>
              <span>vs last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        {/* Revenue vs Expenses */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 style={{ fontSize: '0.9375rem' }}>Revenue vs Expenses</h3>
              <p className="text-xs text-muted mt-1">Current period overview</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueExpenseData} barSize={40} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v/1000).toFixed(0)}k`} />
              <RechartsTooltip formatter={(v: any) => fmt(Number(v))} contentStyle={{ borderRadius: 10, border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)', fontSize: 13 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Revenue" fill="#3b82f6" radius={[6,6,0,0]} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[6,6,0,0]} />
              <Bar dataKey="Net Income" fill="#10b981" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Asset Distribution */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 style={{ fontSize: '0.9375rem' }}>Asset Distribution</h3>
              <p className="text-xs text-muted mt-1">Breakdown by asset type</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={assetData}
                cx="50%" cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={3}
                dataKey="value"
              >
                {assetData.map((_, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <RechartsTooltip formatter={(v: any) => fmt(Number(v))} contentStyle={{ borderRadius: 10, border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)', fontSize: 13 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cash Flow */}
      <div style={{ marginBottom: '1.25rem' }}>
        {/* Cash Flow Area Chart */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 style={{ fontSize: '0.9375rem' }}>Cash Flow Trend</h3>
              <p className="text-xs text-muted mt-1">Monthly cash inflows vs outflows</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={cashFlowData} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
              <defs>
                <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v/1000).toFixed(0)}k`} />
              <RechartsTooltip formatter={(v: any) => fmt(Number(v))} contentStyle={{ borderRadius: 10, border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)', fontSize: 13 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="In" stroke="#3b82f6" strokeWidth={2} fill="url(#inGrad)" name="Cash In" dot={{ r: 4, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }} />
              <Area type="monotone" dataKey="Out" stroke="#ef4444" strokeWidth={2} fill="url(#outGrad)" name="Cash Out" dot={{ r: 4, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card" style={{ padding: 0 }}>
        <div className="flex justify-between items-center" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <h3 style={{ fontSize: '0.9375rem' }}>Recent Journal Entries</h3>
            <p className="text-xs text-muted mt-1">Latest {recent.length} transactions posted</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/journal')}>View All</button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Type</th>
              <th className="text-right">Debit</th>
              <th className="text-right">Credit</th>
            </tr>
          </thead>
          <tbody>
            {recent.map(tx => {
              const tD = tx.lines.reduce((s, l) => s + l.debit, 0);
              const tC = tx.lines.reduce((s, l) => s + l.credit, 0);
              return (
                <tr key={tx.id}>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{tx.date}</td>
                  <td style={{ fontWeight: 500 }}>{tx.description}</td>
                  <td>
                    <span className={`badge badge-${tx.type === 'Operating' ? 'primary' : tx.type === 'Investing' ? 'warning' : tx.type === 'Financing' ? 'success' : 'neutral'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="text-right" style={{ color: 'var(--success-color)', fontWeight: 600 }}>{fmt(tD)}</td>
                  <td className="text-right" style={{ color: 'var(--danger-color)', fontWeight: 600 }}>{fmt(tC)}</td>
                </tr>
              );
            })}
            {recent.length === 0 && (
              <tr><td colSpan={5} className="text-center text-muted" style={{ padding: '2rem' }}>No transactions yet. <button className="btn btn-primary btn-sm" onClick={() => navigate('/journal')}>Add First Entry</button></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
