import React, { createContext, useContext, useState, useEffect } from "react";
import { User, getCurrentUser, login, logout, register, updateUserDetails } from "./authService";

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => User | null;
  register: (data: Partial<User>) => User | null;
  updateUser: (data: Partial<User>) => User | null;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const usr = getCurrentUser();
    if (usr) setUser(usr);
  }, []);

  const handleLogin = (email: string, pass: string) => {
    const usr = login(email, pass);
    if (usr) setUser(usr);
    return usr;
  };

  const handleRegister = (data: Partial<User>) => {
    const usr = register(data);
    if (usr) setUser(usr);
    return usr;
  };

  const handleUpdateUser = (data: Partial<User>) => {
    if (!user) return null;
    const updated = updateUserDetails(user.id, data);
    if (updated) setUser(updated);
    return updated;
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login: handleLogin,
        register: handleRegister,
        updateUser: handleUpdateUser,
        logout: handleLogout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
