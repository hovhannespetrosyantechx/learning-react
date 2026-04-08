import { createContext } from 'react';

export interface User {
  username: string;
}

interface UserContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  handleLogin: (username: string) => void;
  handleLogout: () => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);