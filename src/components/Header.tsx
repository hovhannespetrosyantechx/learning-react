import { useUser } from "../context/UserContext";

export const Header = () => {
  const { isLoggedIn, currentUser, handleLogout } = useUser();

  return (
    <header className="app-header">
      <div className="app-header__brand">
        <div className="app-header__logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img">
            <path
              d="M6 12h3l1.4-3.5L13 16l1.6-4H18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2>Personal Dashboard</h2>
      </div>

      <nav className="app-header__nav">
        {isLoggedIn ? (
          <div className="app-header__actions">
            <span className="app-header__welcome">Welcome back,</span>
            <strong className="app-header__email">{currentUser?.email}</strong>
            <button className="app-header__logout" onClick={handleLogout}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M10 17l5-5-5-5M15 12H3M13 3h5a1 1 0 011 1v16a1 1 0 01-1 1h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Logout
            </button>
          </div>
        ) : (
          <span className="app-header__prompt">
            Please log in to access your dashboard
          </span>
        )}
      </nav>
    </header>
  );
};
