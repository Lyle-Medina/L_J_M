// contexts/UserContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface User {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
}

interface UserContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (fullname: string, email: string, password: string) => Promise<boolean>;
  updateUser: (userId: string, fullname: string, email: string, password?: string) => Promise<boolean>;
  getUsers: () => Promise<User[]>;
  deleteUser: (userId: string) => Promise<boolean>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    full_name: 'Admin User',
    created_at: new Date().toISOString(),
  },
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState<User[]>(mockUsers);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setUser(JSON.parse(userData));
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Auth check failed:', error);
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock authentication - replace with real API call
      const foundUser = users.find(u => u.email === email);
      if (foundUser) {
        setUser(foundUser);
        await AsyncStorage.setItem('userData', JSON.stringify(foundUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('userData');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const register = async (fullname: string, email: string, password: string): Promise<boolean> => {
    try {
      // Check if user already exists
      const userExists = users.some(u => u.email === email);
      if (userExists) {
        return false;
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        email,
        full_name: fullname,
        created_at: new Date().toISOString(),
      };

      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const updateUser = async (userId: string, fullname: string, email: string, password?: string): Promise<boolean> => {
    try {
      // Check if email is taken by another user
      const emailTaken = users.some(u => u.email === email && u.id !== userId);
      if (emailTaken) {
        return false;
      }

      const updatedUsers = users.map(u => 
        u.id === userId ? { ...u, full_name: fullname, email } : u
      );
      
      setUsers(updatedUsers);
      
      // Update current user if it's the logged-in user
      if (user && user.id === userId) {
        const updatedUser = { ...user, full_name: fullname, email };
        setUser(updatedUser);
        await AsyncStorage.setItem('userData', JSON.stringify(updatedUser));
      }
      
      return true;
    } catch (error) {
      console.error('Update user failed:', error);
      return false;
    }
  };

  const getUsers = async (): Promise<User[]> => {
    return users;
  };

  const deleteUser = async (userId: string): Promise<boolean> => {
    try {
      // Don't allow user to delete themselves
      if (user && user.id === userId) {
        return false;
      }

      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      return true;
    } catch (error) {
      console.error('Delete user failed:', error);
      return false;
    }
  };

  return (
    <UserContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout, 
      register, 
      updateUser, 
      getUsers, 
      deleteUser 
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}