import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>, password: string) => Promise<void>;
  logout: () => void;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock functions for frontend demonstration
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // This would be a fetch to your backend in a real implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user for demonstration
      const mockUser: User = {
        id: '123',
        email,
        firstName: 'Alex',
        lastName: 'Johnson',
        role: email.includes('employer') ? 'employer' : 'student',
        university: 'State University',
        verified: true,
        profileImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
      };
      
      setUser(mockUser);
      localStorage.setItem('campusCash_user', JSON.stringify(mockUser));
    } catch (err) {
      setError('Invalid email or password');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: Partial<User>, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // This would be a fetch to your backend in a real implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful registration
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: userData.email || '',
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        role: userData.role || 'student',
        university: userData.university,
        company: userData.company,
        verified: false,
        profileImage: undefined
      };
      
      setUser(newUser);
      localStorage.setItem('campusCash_user', JSON.stringify(newUser));
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campusCash_user');
  };

  const resetPassword = async (email: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // This would be a fetch to your backend in a real implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock success
      return Promise.resolve();
    } catch (err) {
      setError('Password reset failed. Please try again.');
      console.error(err);
      return Promise.reject(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check for saved user on mount
    const savedUser = localStorage.getItem('campusCash_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error('Failed to parse saved user', err);
        localStorage.removeItem('campusCash_user');
      }
    }
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      error, 
      login, 
      register, 
      logout, 
      resetPassword 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};