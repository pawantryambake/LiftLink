import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session from stored token on app load
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('liftlink_token');
      if (token) {
        try {
          const data = await api.get('/auth/me');
          if (data.success) {
            setUser(data.user);
          } else {
            // Token is invalid / expired
            localStorage.removeItem('liftlink_token');
            localStorage.removeItem('liftlink_user');
          }
        } catch (e) {
          localStorage.removeItem('liftlink_token');
          localStorage.removeItem('liftlink_user');
        }
      }
      setLoading(false);
    };

    restoreSession();

    // Listen for 401 auto-logout event from api.js
    const handleUnauthorized = () => {
      setUser(null);
    };
    window.addEventListener('liftlink-unauthorized', handleUnauthorized);
    return () => window.removeEventListener('liftlink-unauthorized', handleUnauthorized);
  }, []);

  /**
   * Register a new account
   */
  const register = async ({ name, email, password, role = 'user' }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post('/auth/register', { name, email, password, role });
      if (data.success) {
        localStorage.setItem('liftlink_token', data.token);
        localStorage.setItem('liftlink_user', JSON.stringify(data.user));
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        setError(data.message);
        return { success: false, message: data.message };
      }
    } catch (e) {
      setError('Registration failed. Please try again.');
      return { success: false, message: 'Registration failed.' };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login with email + password
   */
  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post('/auth/login', { email, password });
      if (data.success) {
        localStorage.setItem('liftlink_token', data.token);
        localStorage.setItem('liftlink_user', JSON.stringify(data.user));
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        setError(data.message);
        return { success: false, message: data.message };
      }
    } catch (e) {
      setError('Login failed. Please try again.');
      return { success: false, message: 'Login failed.' };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Admin login — same flow but validates role === admin
   */
  const adminLogin = async ({ email, password }) => {
    const result = await login({ email, password });
    if (result.success && result.user.role !== 'admin') {
      logout();
      return { success: false, message: 'Access denied. Admin credentials required.' };
    }
    return result;
  };

  /**
   * Logout
   */
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('liftlink_token');
    localStorage.removeItem('liftlink_user');
  }, []);

  /**
   * Update user state after profile edit
   */
  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      localStorage.setItem('liftlink_user', JSON.stringify(updated));
      return updated;
    });
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    error,
    login,
    register,
    adminLogin,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
