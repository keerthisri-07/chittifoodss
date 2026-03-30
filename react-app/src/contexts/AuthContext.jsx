import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chittiCurrentUser')); } catch { return null; }
  });

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('chittiUsers') || '[]');
    const existing = users.find(u => u.email === email);

    if (existing) {
      if (existing.password !== password) return { ok: false, msg: 'Invalid password. Try again.' };
      localStorage.setItem('chittiCurrentUser', JSON.stringify(existing));
      setUser(existing);
      return { ok: true, msg: 'Welcome back! 👋', isNew: false };
    }

    const newUser = { email, password, name: email.split('@')[0], phone: '', address: '', joinedAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('chittiUsers', JSON.stringify(users));
    localStorage.setItem('chittiCurrentUser', JSON.stringify(newUser));
    setUser(newUser);
    return { ok: true, msg: 'Account created! Welcome! 🎉', isNew: true };
  };

  const logout = () => {
    localStorage.removeItem('chittiCurrentUser');
    setUser(null);
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('chittiCurrentUser', JSON.stringify(updated));
    const users = JSON.parse(localStorage.getItem('chittiUsers') || '[]');
    const idx = users.findIndex(u => u.email === updated.email);
    if (idx !== -1) { users[idx] = { ...users[idx], ...updated }; localStorage.setItem('chittiUsers', JSON.stringify(users)); }
    setUser(updated);
  };

  return <AuthContext.Provider value={{ user, login, logout, updateProfile }}>{children}</AuthContext.Provider>;
}
