import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { UserDTO } from '../types/weather.types';

interface AuthContextType {
  user: UserDTO | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserDTO | null>(() => {
    const savedToken = localStorage.getItem('weather_corp_token');
    if (savedToken) {
      return {
        id: '1',
        email: 'admin@weather.corp',
        fullName: 'Admin User',
        roles: ['ADMIN'],
        preferences: { unit: 'C', alertThresholds: { temperature: 35, windSpeed: 50 } }
      };
    }
    return null;
  });

  const login = (token: string) => {
    localStorage.setItem('weather_corp_token', token);
    setUser({
      id: '1',
      email: 'admin@weather.corp',
      fullName: 'Admin User',
      roles: ['ADMIN'],
      preferences: { unit: 'C', alertThresholds: { temperature: 35, windSpeed: 50 } }
    });
  };

  const logout = () => {
    localStorage.removeItem('weather_corp_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
