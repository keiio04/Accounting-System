import React from 'react';
import { useLogs } from '../context/LogContext';
import { Activity } from 'lucide-react';

const ActivityLogs: React.FC = () => {
  const { logs } = useLogs();

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1 className="page-title">Activity Logs</h1>
          <p className="page-subtitle">System audit trail. All actions are securely recorded.</p>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>User</th>
              <th>Action</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => {
              const date = new Date(log.timestamp);
              return (
                <tr key={log.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <div style={{ fontWeight: 500 }}>{date.toLocaleDateString()}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{date.toLocaleTimeString()}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{log.userName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.userRole}</div>
                  </td>
                  <td>
                    <span style={{ 
                      fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600,
                      background: 'rgba(59,130,246,0.1)', color: '#3b82f6'
                    }}>
                      {log.action}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-color)', fontSize: '0.875rem' }}>
                    {log.details}
                  </td>
                </tr>
              );
            })}
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-muted" style={{ padding: '3rem' }}>
                  <Activity size={32} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                  <p>No activity logs recorded yet.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
