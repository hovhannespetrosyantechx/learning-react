import { useUser } from "../context/UserContext";
import { NavLink, useNavigate } from "react-router-dom";

export const Header = () => {
  const { isLoggedIn, currentUser, handleLogout } = useUser();
  const navigate = useNavigate();

  const onLogout = () => {
    handleLogout();
    navigate("/");
  };

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <div className="app-header__logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path
                d="M12 3.6l1.36 5.28a1.5 1.5 0 001.06 1.06l5.28 1.36-5.28 1.36a1.5 1.5 0 00-1.06 1.06L12 19.04l-1.36-5.28a1.5 1.5 0 00-1.06-1.06L4.3 11.34l5.28-1.36a1.5 1.5 0 001.06-1.06L12 3.6z"
                fill="currentColor"
              />
              <path
                d="M19 3v4M21 5h-4M5 17v2M6 18H4"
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
              <div className="app-header__links">
                <NavLink
                  to={`/user/${currentUser?.username}`}
                  className={({ isActive }) =>
                    isActive
                      ? "app-header__link app-header__link--active"
                      : "app-header__link"
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/articles"
                  className={({ isActive }) =>
                    isActive
                      ? "app-header__link app-header__link--active"
                      : "app-header__link"
                  }
                >
                  Articles
                </NavLink>
              </div>
              <div className="app-header__user">
                <span className="app-header__welcome">Welcome back,</span>
                <strong className="app-header__email">
                  {currentUser?.username}
                </strong>
              </div>
              <button className="app-header__logout" onClick={onLogout}>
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
      </div>
    </header>
  );
};
