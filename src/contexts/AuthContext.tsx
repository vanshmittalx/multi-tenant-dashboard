import React, { createContext, useState, type ReactNode } from 'react';
import type { User, Tenant } from '../types';
import { mockApi } from '../services/mockApi';
import { tenants } from '../mocks/data';

interface AuthContextType {
  user: User | null;
  tenant: Tenant | null;
  isAuthenticated: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Initialize with a default user for easier development?
  // Or start logged out. Let's start logged out, but we might auto-login in useEffect for demo.
  
  const login = async (userId: string) => {
    setIsLoading(true);
    try {
        const loggedInUser = await mockApi.login(userId);
        if (loggedInUser) {
            setUser(loggedInUser);
            // Auto-set tenant based on user's assigned tenantId
            const userTenant = tenants.find(t => t.id === loggedInUser.tenantId);
            setTenant(userTenant || null);
        }
    } catch (error) {
        console.error("Login failed", error);
    } finally {
        setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setTenant(null);
  };

  return (
    <AuthContext.Provider value={{ user, tenant, isAuthenticated: !!user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
