import { createContext, useContext, useState } from 'react';

export interface User {
  username: string;
  email: string;
}

interface UserContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  handleLogin: (username: string, email: string) => void;
  handleLogout: () => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (username: string, email: string) => {
    setLoggedIn(true);
    setCurrentUser({ username , email});

  };

  const handleLogout = () => {
    setLoggedIn(false);
    setCurrentUser(null);
  };
  
  return (
    <UserContext.Provider
      value={{
        isLoggedIn,
        currentUser,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </UserContext.Provider>
  );

}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};