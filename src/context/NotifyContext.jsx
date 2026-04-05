// src/context/NotifyContext.jsx
import React, { createContext, useContext, useState } from 'react';

const NotifyContext = createContext();

export const useNotify = () => {
  const context = useContext(NotifyContext);
  if (!context) {
    throw new Error('useNotify must be used within NotifyProvider');
  }
  return context;
};

export const NotifyProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <NotifyContext.Provider value={{ showNotification }}>
      {children}
      {notification && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
    </NotifyContext.Provider>
  );
};