import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, userAPI } from '../services/api';
import socketService from '../services/socket';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('chattrix_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('chattrix_token') || null);
  const [loading, setLoading] = useState(true);

  // Initialize and verify user on startup
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('chattrix_token');
      if (storedToken) {
        try {
          const res = await userAPI.getLoggedUser();
          if (res.success && res.data) {
            setUser(res.data);
            localStorage.setItem('chattrix_user', JSON.stringify(res.data));
            // Connect to socket with user ID
            socketService.connect(res.data._id);
          } else {
            logout();
          }
        } catch (error) {
          console.warn('Auth token verification failed:', error.message);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password, rememberMe = true) => {
    try {
      const res = await authAPI.login({ email, password });
      if (res.success && res.token) {
        setToken(res.token);
        setUser(res.user);
        if (rememberMe) {
          localStorage.setItem('chattrix_token', res.token);
          localStorage.setItem('chattrix_user', JSON.stringify(res.user));
        } else {
          sessionStorage.setItem('chattrix_token', res.token);
          sessionStorage.setItem('chattrix_user', JSON.stringify(res.user));
        }
        socketService.connect(res.user._id);
        toast.success(`Welcome back, ${res.user.firstname}!`);
        return { success: true };
      } else {
        throw new Error(res.message || 'Login failed');
      }
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    try {
      const res = await authAPI.signup(userData);
      if (res.success) {
        toast.success('Account created successfully! You can now log in.');
        return { success: true };
      } else {
        throw new Error(res.message || 'Registration failed');
      }
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('chattrix_token');
    localStorage.removeItem('chattrix_user');
    sessionStorage.removeItem('chattrix_token');
    sessionStorage.removeItem('chattrix_user');
    setToken(null);
    setUser(null);
    socketService.disconnect();
  };

  const updateProfile = async (profileData) => {
    try {
      const res = await userAPI.updateProfile(profileData);
      if (res.success && res.data) {
        setUser(res.data);
        localStorage.setItem('chattrix_user', JSON.stringify(res.data));
        toast.success('Profile updated successfully');
        return { success: true, data: res.data };
      } else {
        throw new Error(res.message || 'Update failed');
      }
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
