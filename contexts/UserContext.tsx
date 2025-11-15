import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface User {
  id: string;
  full_name: string;
  email: string;
  password: string; // In a real app, this would be hashed
  created_at: string;
}

interface UserContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (fullName: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (id: string, fullName: string, email: string, password?: string) => Promise<boolean>;
  deleteUser: (id: string) => Promise<boolean>;
  getUsers: () => Promise<User[]>;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('currentUser');
      const storedUsers = await AsyncStorage.getItem('users');

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUsers = async (userList: User[]) => {
    try {
      await AsyncStorage.setItem('users', JSON.stringify(userList));
      setUsers(userList);
    } catch (error) {
      console.error('Error saving users:', error);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const storedUsers = await AsyncStorage.getItem('users');
      if (storedUsers) {
        const userList: User[] = JSON.parse(storedUsers);
        const foundUser = userList.find(u => u.email === email && u.password === password);

        if (foundUser) {
          setUser(foundUser);
          await AsyncStorage.setItem('currentUser', JSON.stringify(foundUser));
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error during login:', error);
      return false;
    }
  };

  const register = async (fullName: string, email: string, password: string): Promise<boolean> => {
    try {
      const storedUsers = await AsyncStorage.getItem('users');
      let userList: User[] = storedUsers ? JSON.parse(storedUsers) : [];

      // Check if email already exists
      if (userList.some(u => u.email === email)) {
        return false;
      }

      const newUser: User = {
        id: Date.now().toString(),
        full_name: fullName,
        email,
        password, // In a real app, hash this
        created_at: new Date().toISOString(),
      };

      userList.push(newUser);
      await saveUsers(userList);
      return true;
    } catch (error) {
      console.error('Error during registration:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('currentUser');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const updateUser = async (id: string, fullName: string, email: string, password?: string): Promise<boolean> => {
    try {
      const storedUsers = await AsyncStorage.getItem('users');
      if (storedUsers) {
        let userList: User[] = JSON.parse(storedUsers);
        const userIndex = userList.findIndex(u => u.id === id);

        if (userIndex !== -1) {
          // Check if email is already taken by another user
          if (userList.some(u => u.email === email && u.id !== id)) {
            return false;
          }

          userList[userIndex] = {
            ...userList[userIndex],
            full_name: fullName,
            email,
            ...(password && { password }),
          };

          await saveUsers(userList);

          // Update current user if it's the logged-in user
          if (user && user.id === id) {
            const updatedUser = userList[userIndex];
            setUser(updatedUser);
            await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUser));
          }

          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error updating user:', error);
      return false;
    }
  };

  const deleteUser = async (id: string): Promise<boolean> => {
    try {
      const storedUsers = await AsyncStorage.getItem('users');
      if (storedUsers) {
        let userList: User[] = JSON.parse(storedUsers);
        const filteredUsers = userList.filter(u => u.id !== id);

        if (filteredUsers.length !== userList.length) {
          await saveUsers(filteredUsers);

          // Logout if the deleted user is the current user
          if (user && user.id === id) {
            await logout();
          }

          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  };

  const getUsers = async (): Promise<User[]> => {
    try {
      const storedUsers = await AsyncStorage.getItem('users');
      return storedUsers ? JSON.parse(storedUsers) : [];
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  };

  const value: UserContextType = {
    user,
    users,
    login,
    register,
    logout,
    updateUser,
    deleteUser,
    getUsers,
    isLoading,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
