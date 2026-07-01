import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('portfolioToken'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('portfolioUser') || 'null'));

  const value = useMemo(
    () => ({
      token,
      user,
      async login(credentials) {
        const data = await api.login(credentials);
        localStorage.setItem('portfolioToken', data.token);
        localStorage.setItem('portfolioUser', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      },
      logout() {
        localStorage.removeItem('portfolioToken');
        localStorage.removeItem('portfolioUser');
        setToken(null);
        setUser(null);
      }
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
