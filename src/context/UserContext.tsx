import { createContext, useContext, useEffect, useState } from "react";
import { saveUser, clearSavedUser, getSavedUser } from "../utils/authHelpers";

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

export const UserContext = createContext<UserContextType | undefined>(
  undefined,
);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setLoggedIn] = useState(() => {
    return getSavedUser() !== null;
  });
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = getSavedUser();
    if (savedUser) {
      setLoggedIn(true);
      setCurrentUser(savedUser);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      saveUser(currentUser);
    } else {
      clearSavedUser();
    }
  }, [currentUser]);

  const handleLogin = (username: string, email: string) => {
    setLoggedIn(true);
    setCurrentUser({ username, email });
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
      }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
