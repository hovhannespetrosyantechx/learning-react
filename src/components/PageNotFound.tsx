import { Link } from "react-router-dom";

export const PageNotFound = () => {
  return (
    <main className="not-found">
      <div className="not-found__content">
        <div className="not-found__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="not-found__title">404</h1>
        <h2 className="not-found__subtitle">Page Not Found</h2>
        <p className="not-found__message">
          Oops! The page you are looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
        <Link to="/" className="not-found__action">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Return to Home
        </Link>
      </div>
    </main>
  );
};