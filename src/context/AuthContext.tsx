import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { loginUser } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('studymate_admin_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('studymate_admin_user');
    if (savedUser && token) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed.is_superuser || parsed.is_staff) {
          setUser(parsed);
        } else {
          logout();
        }
      } catch (e) {
        logout();
      }
    }
    setIsLoading(false);
  }, [token]);

  const login = async (email: string, pass: string) => {
    const data = await loginUser(email, pass);
    
    // Strict security check: Superuser or Staff ONLY
    if (!data.user.is_superuser && !data.user.is_staff) {
      throw new Error("Kirish rad etildi! Ushbu tizimga faqat Admin va Superuserlar kira oladi.");
    }

    localStorage.setItem('studymate_admin_token', data.tokens.access);
    localStorage.setItem('studymate_admin_user', JSON.stringify(data.user));
    setToken(data.tokens.access);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('studymate_admin_token');
    localStorage.removeItem('studymate_admin_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth AuthProvider ichida ishlatilishi kerak');
  }
  return context;
};
