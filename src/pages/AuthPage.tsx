import React, { useState, useEffect } from 'react';
import { useAuth, saveUser, getStoredUsers } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, ArrowRight, CheckCircle, BarChart3 } from 'lucide-react';

type Mode = 'login' | 'register';

const AuthPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('login');

  // Login Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regRole, setRegRole] = useState('Student');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // UI States
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  // Clear errors when switching modes
  useEffect(() => {
    setLoginError('');
    setRegError('');
    setRegSuccess(false);
    setShowPass(false);
    setShowConfirm(false);
  }, [mode]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const users = getStoredUsers();
    const user = users.find(u => u.email === loginEmail && u.password === loginPass);
    if (user) {
      login({ id: user.id, name: user.name, email: user.email, role: user.role });
      navigate('/');
    } else {
      setLoginError('Invalid email or password.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(false);

    if (regPass.length < 6) {
      setRegError('Password must be at least 6 characters.');
      return;
    }
    if (regPass !== regConfirm) {
      setRegError('Passwords do not match.');
      return;
    }
    if (!agreedToTerms) {
      setRegError('You must agree to the terms and conditions.');
      return;
    }

    const users = getStoredUsers();
    if (users.find(u => u.email === regEmail)) {
      setRegError('Email is already registered.');
      return;
    }

    saveUser({
      id: Date.now().toString(),
      name: regName,
      email: regEmail,
      password: regPass,
      role: regRole,
    });

    setRegSuccess(true);
    setTimeout(() => {
      setMode('login');
      setLoginEmail(regEmail);
      setLoginPass('');
    }, 2000);
  };

  const getPasswordStrength = (pw: string) => {
    if (!pw) return { level: 0, label: '', color: 'transparent' };
    if (pw.length < 6) return { level: 1, label: 'Weak', color: '#fca5a5' };
    if (pw.length >= 8 && /[A-Z]/.test(pw) && /[0-9]/.test(pw)) return { level: 3, label: 'Strong', color: '#86efac' };
    return { level: 2, label: 'Fair', color: '#fde047' };
  };
  const strength = getPasswordStrength(regPass);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

        * { box-sizing: border-box; }

        @keyframes animateGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatUp {
          0%   { opacity: 0; transform: translateY(40px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes floatOrbit {
          0% { transform: translate(0, 0) rotate(0deg) scale(1); }
          33% { transform: translate(30px, -50px) rotate(120deg) scale(1.1); }
          66% { transform: translate(-20px, 20px) rotate(240deg) scale(0.9); }
          100% { transform: translate(0, 0) rotate(360deg) scale(1); }
        }

        .auth-root {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
          background: linear-gradient(-45deg, #a78bfa, #38bdf8, #818cf8, #2dd4bf);
          background-size: 400% 400%;
          animation: animateGradient 15s ease infinite;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Abstract floating orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.7;
          z-index: 0;
        }
        .orb-1 {
          width: 600px; height: 600px; background: #fdf4ff;
          top: -10%; left: -10%; animation: floatOrbit 20s infinite linear;
        }
        .orb-2 {
          width: 700px; height: 700px; background: #e0e7ff;
          bottom: -20%; right: -10%; animation: floatOrbit 25s infinite linear reverse;
        }
        .orb-3 {
          width: 500px; height: 500px; background: #ccfbf1;
          top: 30%; left: 40%; animation: floatOrbit 30s infinite linear;
        }

        /* Main Glass Container */
        .auth-glass-container {
          display: flex;
          flex-direction: column;
          width: 100%;
          max-width: 1050px;
          min-height: 620px;
          background: rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 36px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255,255,255,0.8);
          overflow: hidden;
          position: relative;
          z-index: 10;
          animation: floatUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (min-width: 900px) {
          .auth-glass-container { flex-direction: row; }
        }

        /* ── LEFT PANEL ── */
        .auth-left {
          flex: 1;
          padding: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.2) 100%);
          border-right: 1px solid rgba(255,255,255,0.4);
          position: relative;
        }
        @media (max-width: 899px) {
          .auth-left { display: none; }
        }

        .auth-brand-icon {
          width: 80px; height: 80px;
          border-radius: 24px;
          background: #ffffff;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 12px 30px rgba(99,102,241,0.15), inset 0 2px 4px rgba(255,255,255,1);
          margin-bottom: 2rem;
          color: #6366f1;
        }

        .auth-left h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 2.75rem; font-weight: 800;
          color: #0f172a; margin: 0 0 1rem 0;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .auth-left p {
          font-size: 1.05rem;
          color: #334155;
          margin: 0;
          line-height: 1.6;
          font-weight: 500;
        }

        .auth-left-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.8);
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #4f46e5;
          margin-top: auto;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        /* ── RIGHT PANEL (Forms) ── */
        .auth-right {
          flex: 1.1;
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: rgba(255,255,255,0.65);
        }
        @media (min-width: 900px) {
          .auth-right { padding: 4rem; }
        }

        .auth-right-inner {
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
        }

        /* Mobile Header */
        .auth-mobile-header {
          display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem;
        }
        @media (min-width: 900px) { .auth-mobile-header { display: none; } }
        .auth-mobile-header .icon {
          width: 40px; height: 40px; border-radius: 12px; background: #fff;
          display: flex; align-items: center; justify-content: center;
          color: #6366f1; box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        .auth-mobile-header h2 { font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 800; color: #0f172a; margin: 0; }

        .auth-right-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem; font-weight: 800; color: #0f172a;
          letter-spacing: -0.03em; margin: 0 0 0.5rem 0;
        }
        .auth-right-sub {
          font-size: 0.95rem; color: #475569; margin: 0 0 2rem 0;
        }

        /* Tab Switcher */
        .auth-tabs {
          display: flex;
          background: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.8);
          border-radius: 14px;
          padding: 6px;
          margin-bottom: 2rem;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
        }
        .auth-tab-btn {
          flex: 1; padding: 0.7rem;
          border: none; border-radius: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem; font-weight: 600;
          cursor: pointer; transition: all 0.3s ease;
          background: transparent; color: #64748b;
        }
        .auth-tab-btn.active {
          background: #ffffff;
          color: #0f172a;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .auth-tab-btn:hover:not(.active) { color: #334155; }

        /* Form Fields */
        .auth-field { margin-bottom: 1.25rem; }
        .auth-field-label {
          display: block;
          font-size: 0.85rem; font-weight: 600;
          color: #334155; margin-bottom: 0.5rem;
        }
        .auth-field-input {
          width: 100%;
          padding: 0.8rem 1.25rem;
          border: 1px solid rgba(255,255,255,0.8);
          border-radius: 12px;
          background: rgba(255,255,255,0.5);
          color: #0f172a;
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          outline: none;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
          transition: all 0.2s;
        }
        .auth-field-input::placeholder { color: #94a3b8; }
        .auth-field-input:focus {
          background: #ffffff;
          border-color: #818cf8;
          box-shadow: 0 0 0 4px rgba(129,140,248,0.15);
        }

        .auth-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        .auth-field-pw { position: relative; }
        .auth-field-pw .auth-field-input { padding-right: 3rem; }
        .auth-pw-toggle {
          position: absolute; right: 1rem; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; color: #94a3b8;
          display: flex; align-items: center; padding: 0; transition: color 0.2s;
        }
        .auth-pw-toggle:hover { color: #475569; }

        /* Password Strength */
        .auth-strength {
          display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;
        }
        .auth-strength-bar {
          flex: 1; height: 4px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden;
        }
        .auth-strength-fill { height: 100%; border-radius: 4px; transition: width 0.3s; }
        .auth-strength-label { font-size: 0.75rem; font-weight: 700; min-width: 40px; }

        /* Helper row */
        .auth-helper-row {
          display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;
        }
        .auth-forgot {
          font-size: 0.85rem; color: #6366f1; cursor: pointer; font-weight: 600;
          background: none; border: none; padding: 0; font-family: inherit;
        }
        .auth-forgot:hover { text-decoration: underline; }

        /* Checkbox */
        .auth-terms-box {
          display: flex; align-items: flex-start; gap: 0.75rem;
          padding: 1rem; background: rgba(255,255,255,0.4);
          border: 1px solid rgba(255,255,255,0.8); border-radius: 12px;
          margin-bottom: 1.5rem; transition: all 0.2s;
        }
        .auth-terms-box.checked { background: rgba(255,255,255,0.8); border-color: #6366f1; }
        .auth-terms-box input[type="checkbox"] { width: 18px; height: 18px; accentColor: #6366f1; cursor: pointer; margin-top: 2px; }
        .auth-terms-box label { font-size: 0.85rem; color: #475569; line-height: 1.5; cursor: pointer; }
        .auth-terms-box label span { color: #6366f1; font-weight: 700; }
        .auth-terms-box label span:hover { text-decoration: underline; }

        /* Submit Button */
        .auth-submit-btn {
          width: 100%; padding: 0.9rem;
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: #ffffff; border: none; border-radius: 12px;
          font-family: 'Outfit', sans-serif; font-size: 1.05rem; font-weight: 700;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem;
          box-shadow: 0 8px 20px rgba(99,102,241,0.3); transition: all 0.2s;
        }
        .auth-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 25px rgba(99,102,241,0.4); }
        .auth-submit-btn:active { transform: translateY(0); }
        .auth-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        /* Alerts */
        .auth-alert {
          display: flex; align-items: center; gap: 0.5rem; padding: 0.85rem 1rem;
          border-radius: 12px; font-size: 0.9rem; font-weight: 500; margin-bottom: 1.5rem;
        }
        .auth-alert.error { background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; }
        .auth-alert.success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; }

        /* Switch */
        .auth-switch { text-align: center; margin-top: 1.5rem; font-size: 0.9rem; color: #64748b; }
        .auth-switch button { background: none; border: none; color: #6366f1; font-weight: 700; font-family: inherit; font-size: inherit; cursor: pointer; padding: 0 0 0 0.35rem; }
        .auth-switch button:hover { text-decoration: underline; }

        /* Terms modal */
        .auth-modal-backdrop {
          position: fixed; inset: 0; z-index: 100; background: rgba(15,23,42,0.4);
          backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;
          padding: 1.5rem; animation: fadeIn 0.2s ease;
        }
        .auth-modal {
          background: #ffffff; border-radius: 24px; width: 100%; max-width: 600px;
          max-height: 85vh; display: flex; flex-direction: column;
          box-shadow: 0 25px 50px rgba(0,0,0,0.15); overflow: hidden;
          font-family: 'Inter', sans-serif;
        }
        .auth-modal-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.5rem 2rem; border-bottom: 1px solid #f1f5f9;
        }
        .auth-modal-header h3 { font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 800; color: #0f172a; margin: 0; }
        .auth-modal-close { background: #f1f5f9; border: none; cursor: pointer; width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #64748b; font-size: 1.25rem; transition: background 0.2s; }
        .auth-modal-close:hover { background: #e2e8f0; }
        .auth-modal-body { overflow-y: auto; padding: 2rem; flex: 1; color: #475569; font-size: 0.95rem; line-height: 1.7; }
        .auth-modal-body h4 { color: #0f172a; font-size: 1.05rem; font-weight: 700; margin: 1.5rem 0 0.5rem 0; }
        .auth-modal-body h4:first-child { margin-top: 0; }
        .auth-modal-body p { margin: 0 0 1rem 0; }
        .auth-modal-footer { padding: 1.5rem 2rem; border-top: 1px solid #f1f5f9; display: flex; justify-content: flex-end; gap: 1rem; }
        .auth-modal-btn-secondary { padding: 0.75rem 1.5rem; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; color: #334155; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: 600; transition: all 0.2s; }
        .auth-modal-btn-secondary:hover { background: #f8fafc; }
        .auth-modal-btn-primary { padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #6366f1, #4f46e5); border: none; border-radius: 12px; color: #fff; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: 600; box-shadow: 0 4px 12px rgba(99,102,241,0.25); }
      `}</style>

      <div className="auth-root">
        {/* Animated Background Orbs */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>

        <div className="auth-glass-container">
          {/* ── LEFT PANEL ── */}
          <div className="auth-left">
            <div className="auth-brand-icon">
              <BarChart3 size={42} strokeWidth={2.5} />
            </div>
            <h1>AccounTech<br/>AIS Platform</h1>
            <p>Empowering Laguna State Polytechnic University with modern, reliable, and secure accounting tools.</p>
            
            <div className="auth-left-pill">
              <CheckCircle size={16} /> San Pablo Campus Edition
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="auth-right">
            <div className="auth-right-inner">

              {/* Mobile brand */}
              <div className="auth-mobile-header">
                <div className="icon"><BarChart3 size={24} strokeWidth={2.5} /></div>
                <h2>AccounTech AIS</h2>
              </div>

              <h2 className="auth-right-title">{mode === 'login' ? 'Welcome back.' : 'Create account.'}</h2>
              <p className="auth-right-sub">
                {mode === 'login'
                  ? 'Sign in to access your financial dashboard.'
                  : 'Join AccounTech AIS today.'}
              </p>

              {/* Tab switcher */}
              <div className="auth-tabs">
                {(['login', 'register'] as Mode[]).map(m => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setLoginError(''); setRegError(''); }}
                    className={`auth-tab-btn${mode === m ? ' active' : ''}`}
                  >
                    {m === 'login' ? 'Sign In' : 'Create Account'}
                  </button>
                ))}
              </div>

              {/* ─ LOGIN FORM ─ */}
              {mode === 'login' && (
                <form onSubmit={handleLogin}>
                  <div className="auth-field">
                    <label className="auth-field-label">Email Address</label>
                    <input
                      type="email" required
                      placeholder="you@lspu.edu.ph"
                      value={loginEmail}
                      onChange={e => setLoginEmail(e.target.value)}
                      className="auth-field-input"
                    />
                  </div>

                  <div className="auth-field">
                    <div className="auth-helper-row">
                      <label className="auth-field-label" style={{ margin: 0 }}>Password</label>
                      <button type="button" className="auth-forgot">Forgot password?</button>
                    </div>
                    <div className="auth-field-pw">
                      <input
                        type={showPass ? 'text' : 'password'} required
                        placeholder="••••••••"
                        value={loginPass}
                        onChange={e => setLoginPass(e.target.value)}
                        className="auth-field-input"
                      />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="auth-pw-toggle">
                        {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <div className="auth-alert error">
                      <AlertCircle size={16} /> {loginError}
                    </div>
                  )}

                  <button type="submit" className="auth-submit-btn">
                    Sign In <ArrowRight size={18} />
                  </button>
                </form>
              )}

              {/* ─ REGISTER FORM ─ */}
              {mode === 'register' && (
                <form onSubmit={handleRegister}>
                  <div className="auth-field-row auth-field">
                    <div>
                      <label className="auth-field-label">Full Name</label>
                      <input
                        type="text" required placeholder="Juan dela Cruz"
                        value={regName} onChange={e => setRegName(e.target.value)}
                        className="auth-field-input"
                      />
                    </div>
                    <div>
                      <label className="auth-field-label">Role</label>
                      <select
                        value={regRole} onChange={e => setRegRole(e.target.value)}
                        className="auth-field-input" style={{ cursor: 'pointer' }}
                      >
                        <option>Student</option>
                        <option>Instructor</option>
                      </select>
                    </div>
                  </div>

                  <div className="auth-field">
                    <label className="auth-field-label">Email Address</label>
                    <input
                      type="email" required placeholder="you@lspu.edu.ph"
                      value={regEmail} onChange={e => setRegEmail(e.target.value)}
                      className="auth-field-input"
                    />
                  </div>

                  <div className="auth-field">
                    <label className="auth-field-label">Password</label>
                    <div className="auth-field-pw">
                      <input
                        type={showPass ? 'text' : 'password'} required
                        placeholder="Min. 6 characters"
                        value={regPass} onChange={e => setRegPass(e.target.value)}
                        className="auth-field-input"
                      />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="auth-pw-toggle">
                        {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {regPass && (
                      <div className="auth-strength">
                        <div className="auth-strength-bar">
                          <div
                            className="auth-strength-fill"
                            style={{ width: `${(strength.level / 3) * 100}%`, background: strength.color }}
                          />
                        </div>
                        <span className="auth-strength-label" style={{ color: strength.color }}>{strength.label}</span>
                      </div>
                    )}
                  </div>

                  <div className="auth-field">
                    <label className="auth-field-label">Confirm Password</label>
                    <div className="auth-field-pw">
                      <input
                        type={showConfirm ? 'text' : 'password'} required
                        placeholder="Re-enter your password"
                        value={regConfirm} onChange={e => setRegConfirm(e.target.value)}
                        className="auth-field-input"
                        style={{ borderColor: regConfirm && regConfirm !== regPass ? '#fca5a5' : undefined }}
                      />
                      <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="auth-pw-toggle">
                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {regError && (
                    <div className="auth-alert error">
                      <AlertCircle size={16} /> {regError}
                    </div>
                  )}
                  {regSuccess && (
                    <div className="auth-alert success">
                      <CheckCircle size={16} /> Account created! Redirecting...
                    </div>
                  )}

                  {/* Terms checkbox */}
                  <div className={`auth-terms-box${agreedToTerms ? ' checked' : ''}`}>
                    <input
                      id="terms-checkbox"
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={e => setAgreedToTerms(e.target.checked)}
                    />
                    <label htmlFor="terms-checkbox">
                      I agree to the{' '}
                      <span onClick={e => { e.preventDefault(); setShowTerms(true); }}>Terms</span>
                      {' '}and{' '}
                      <span onClick={e => { e.preventDefault(); setShowTerms(true); }}>Privacy Policy</span>.
                    </label>
                  </div>

                  <button type="submit" className="auth-submit-btn" disabled={!agreedToTerms}>
                    Create Account <ArrowRight size={18} />
                  </button>
                </form>
              )}

              <div className="auth-switch">
                {mode === 'login'
                  ? <>Don't have an account? <button onClick={() => setMode('register')}>Create one</button></>
                  : <>Already have an account? <button onClick={() => setMode('login')}>Sign in</button></>
                }
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ── Terms Modal ── */}
      {showTerms && (
        <div className="auth-modal-backdrop" onClick={() => setShowTerms(false)}>
          <div className="auth-modal" onClick={e => e.stopPropagation()}>
            <div className="auth-modal-header">
              <h3>Terms & Privacy Policy</h3>
              <button className="auth-modal-close" onClick={() => setShowTerms(false)}>✕</button>
            </div>
            <div className="auth-modal-body">
              <h4>1. Acceptance of Terms</h4>
              <p>By creating an account on AccounTech AIS, you agree to comply with and be bound by the following terms and conditions. Please review these terms carefully before registering.</p>

              <h4>2. Use of the System</h4>
              <p>AccounTech AIS is an academic Accounting Information System developed for use within Laguna State Polytechnic University — San Pablo Campus. You agree to use this system solely for lawful accounting and educational purposes. Unauthorized access, data tampering, or misuse of the system is strictly prohibited.</p>

              <h4>3. Account Responsibility</h4>
              <p>You are responsible for maintaining the confidentiality of your login credentials. Any activity conducted under your account is your responsibility. Notify the system administrator immediately if you suspect unauthorized use of your account.</p>

              <h4>4. Data Privacy</h4>
              <p>All personal data collected during registration (name, email, role) is used solely for authentication and access control purposes within this system. We do not share, sell, or disclose your personal information to third parties. Data is stored locally and managed by authorized LSPU administrators only.</p>

              <h4>5. Financial Data</h4>
              <p>All accounting records, journal entries, and financial statements entered into the system are the responsibility of the user. LSPU and the AccounTech development team are not liable for errors in financial data entry or reporting.</p>
            </div>
            <div className="auth-modal-footer">
              <button className="auth-modal-btn-secondary" onClick={() => setShowTerms(false)}>Close</button>
              <button className="auth-modal-btn-primary" onClick={() => { setAgreedToTerms(true); setShowTerms(false); }}>I Agree</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AuthPage;
