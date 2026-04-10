
import type { JSX } from "react";

interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  status: string;
}

export const StatCard = ({ label, value, icon, status }: StatCardProps) => {
  const iconMap: Record<string, JSX.Element> = {
    profile: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 12a3 3 0 100-6 3 3 0 000 6zm-5 8a5 5 0 0110 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    email: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 6h16v12H4zM4 7l8 6 8-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    calendar: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 4v3M17 4v3M5 9h14M6 6h12a1 1 0 011 1v11a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return (
    <div className="stats-card">
      <div className="stats-card__top">
        <span className="stats-card__label">{label}</span>
        <div className={`stats-card__icon stats-card__icon--${icon}`}>
          {iconMap[icon]}
        </div>
      </div>
      <div className="stats-card__info">
        <h3 className="stats-card__value">{value}</h3>
        <p className="stats-card__status">{status}</p>
      </div>
    </div>
  );
};
