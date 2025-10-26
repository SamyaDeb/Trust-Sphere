'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAccount } from 'wagmi';
import { useContract } from './ContractContext';

export enum UserRole {
  ADMIN = 'admin',
  ORGANIZER = 'organizer',
  DONOR = 'donor',
  LOADING = 'loading',
  DISCONNECTED = 'disconnected'
}

export interface User {
  address: string;
  role: UserRole;
  isAdmin: boolean;
  isOrganizer: boolean;
  isDonor: boolean;
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

// Admin address from the contract
const ADMIN_ADDRESS = '0x74E36d4A7b33057e3928CE4bf4C8C53A93361C34';

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { address, isConnected } = useAccount();
  const { contract, isOrganizer, loading: contractLoading } = useContract();
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detectUserRole = async (userAddress: string): Promise<UserRole> => {
    try {
      // Only check if user is admin
      if (userAddress.toLowerCase() === ADMIN_ADDRESS.toLowerCase()) {
        return UserRole.ADMIN;
      }

      // Everyone else can be both organizer (if they register and create charity)
      // and donor at the same time
      // They are shown both dashboards
      return UserRole.DONOR;
    } catch (err) {
      console.error('Error detecting user role:', err);
      return UserRole.DONOR;
    }
  };

  const refreshUser = async () => {
    if (!address || !isConnected) {
      setUser(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const role = await detectUserRole(address);
      
      const newUser: User = {
        address,
        role,
        isAdmin: role === UserRole.ADMIN,
        isOrganizer: role === UserRole.ORGANIZER,
        isDonor: role === UserRole.DONOR,
      };

      setUser(newUser);
      
      // Log user info for debugging
      console.log('User authenticated:', {
        address,
        role,
        isAdmin: newUser.isAdmin,
        isOrganizer: newUser.isOrganizer,
        isDonor: newUser.isDonor,
      });

    } catch (err) {
      console.error('Error refreshing user:', err);
      setError('Failed to detect user role');
    } finally {
      setLoading(false);
    }
  };

  // Detect role when wallet connects or changes
  useEffect(() => {
    if (!isConnected || !address) {
      setUser(null);
      return;
    }

    // Wait for contract to load before detecting role
    if (contractLoading) {
      setUser({
        address,
        role: UserRole.LOADING,
        isAdmin: false,
        isOrganizer: false,
        isDonor: false,
      });
      return;
    }

    refreshUser();
  }, [address, isConnected, isOrganizer, contractLoading]);

  // Update role when organizer status changes
  useEffect(() => {
    if (user && user.role !== UserRole.ADMIN) {
      refreshUser();
    }
  }, [isOrganizer]);

  const value: AuthContextType = {
    user,
    role: user?.role || UserRole.DISCONNECTED,
    isAuthenticated: !!user && user.role !== UserRole.DISCONNECTED && user.role !== UserRole.LOADING,
    loading: loading || contractLoading,
    error,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

