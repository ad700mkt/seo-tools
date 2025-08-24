import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  createClientUser: (clientId: string, clientName: string) => { email: string; password: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Base de datos simulada de usuarios
const userDatabase: Record<string, { password: string; user: User }> = {
  'admin@demo.com': {
    password: 'demo123',
    user: {
      id: '1',
      email: 'admin@demo.com',
      name: 'Admin User',
      role: 'admin',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    }
  },
  'manager@demo.com': {
    password: 'demo123',
    user: {
      id: '2',
      email: 'manager@demo.com',
      name: 'SEO Manager',
      role: 'manager',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    }
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('seo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check credentials in database
    const userRecord = userDatabase[email];
    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user);
      localStorage.setItem('seo_user', JSON.stringify(userRecord.user));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('seo_user');
  };

  const createClientUser = (clientId: string, clientName: string) => {
    // Generar credenciales automáticas para el cliente
    const email = `${clientId}@cliente.seo`;
    const password = `${clientId}2024`;
    
    // Agregar usuario a la base de datos
    userDatabase[email] = {
      password,
      user: {
        id: `client-${clientId}`,
        email,
        name: `Cliente - ${clientName}`,
        role: 'client',
        clientId,
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
      }
    };

    return { email, password };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, createClientUser }}>
      {children}
    </AuthContext.Provider>
  );
};