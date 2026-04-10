import type { User } from "../context/UserContext";

export function getSavedUser(): User | null {
  const savedUser = localStorage.getItem("currentUser");
  return savedUser ? JSON.parse(savedUser) : null;
}

export function saveUser(user: User) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

export function clearSavedUser() {
  localStorage.removeItem("currentUser");
}
