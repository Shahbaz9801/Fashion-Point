// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Demo login
    setUser({
      id: 1,
      name: "Demo User",
      email: email,
      avatar: "https://i.pravatar.cc/150?img=1"
    });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const register = (name, email, password) => {
    // Demo registration
    setUser({
      id: 2,
      name: name,
      email: email,
      avatar: "https://i.pravatar.cc/150?img=5"
    });
    return true;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      register,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};