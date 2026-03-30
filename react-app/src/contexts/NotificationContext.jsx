import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);
export const useNotification = () => useContext(NotificationContext);

let nextId = 0;

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = 'info') => {
    const id = ++nextId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3200);
  }, []);

  return (
    <NotificationContext.Provider value={{ show }}>
      {children}
      <div className="notification-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span className="toast-icon">{{ success: '✅', error: '❌', info: '💡' }[t.type] || '💡'}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}
