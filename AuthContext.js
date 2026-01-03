import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (email, password) => {
    if (email === 'admin.com' && password === 'admin123') {
      const userData = { role: 'admin' };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return '/admin/dashboard';
    } else if (email.endsWith('@customer.com') && password === 'customer123') {
      const userData = { role: 'customer' };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return '/customer/dashboard';
    } else {
      alert('Invalid credentials');
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};