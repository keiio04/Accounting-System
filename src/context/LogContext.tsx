import React, { createContext, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';

export interface ActivityLog {
  id: string;
  timestamp: string;
  userName: string;
  userRole: string;
  action: string;
  details: string;
}

interface LogContextType {
  logs: ActivityLog[];
  logAction: (action: string, details: string) => void;
}

const LogContext = createContext<LogContextType | undefined>(undefined);

export const LogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useLocalStorage<ActivityLog[]>('ais_activity_logs', []);
  const { user } = useAuth();

  const logAction = (action: string, details: string) => {
    if (!user) return; // Only log authenticated actions
    
    const newLog: ActivityLog = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      userName: user.name,
      userRole: user.role,
      action,
      details,
    };
    
    // Add to top of list
    setLogs(prev => [newLog, ...prev]);
  };

  return (
    <LogContext.Provider value={{ logs, logAction }}>
      {children}
    </LogContext.Provider>
  );
};

export const useLogs = () => {
  const ctx = useContext(LogContext);
  if (!ctx) throw new Error('useLogs must be used within LogProvider');
  return ctx;
};
