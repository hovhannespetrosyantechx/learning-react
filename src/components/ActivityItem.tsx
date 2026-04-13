import type { JSX } from "react";

interface ActivityItem {
  label: string;
  status: string;
  icon: string;
  tone: string;
}

export function ActivityItem({ label, status, icon, tone }: ActivityItem) {
  const iconMap: Record<string, JSX.Element> = {
    "trend-up": (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 15l4-4 3 3 4-6M14 8h4v4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    pulse: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 12h4l2-5 4 10 2-5h6"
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
    <article className={`activity-item activity-item--${tone}`}>
      <span className={`activity-item__dot activity-item__dot--${tone}`} />
      <div className="activity-item__content">
        <h4>{label}</h4>
        <p>
          <span className="activity-item__clock" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 8v4l3 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {status}
        </p>
      </div>
      <span className={`activity-item__icon activity-item__icon--${tone}`}>
        {iconMap[icon]}
      </span>
    </article>
  );
}
