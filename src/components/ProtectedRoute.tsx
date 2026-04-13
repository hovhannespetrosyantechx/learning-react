import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}): React.ReactNode {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }
  return children;
}
