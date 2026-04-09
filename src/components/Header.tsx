import { useUser } from "../context/UserContext";

export const Header = () => {
  const { isLoggedIn, currentUser, handleLogout } = useUser();
  console.log(isLoggedIn);
  console.log(currentUser);
  return (
    <header>
      <h2>Logo</h2>
      <nav>
        {isLoggedIn ? (
          <div>
            <span>Welcome, {currentUser?.username}! </span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <span>Please log in to continue</span>
        )}
      </nav>
    </header>
  );
};
