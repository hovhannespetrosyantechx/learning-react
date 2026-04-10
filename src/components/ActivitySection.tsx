import { ActivityItem } from "./ActivityItem";

export function ActivitySection() {
  const activities = [
    {
      label: "Successfully logged in",
      status: "Just now",
      icon: "trend-up",
      tone: "success",
    },
    {
      label: "Dashboard accessed",
      status: "Just now",
      icon: "pulse",
      tone: "info",
    },
  ];

  return (
    <section className="activity-section">
      <div className="activity-section__header">
        <div>
          <h3>
            <span className="activity-section__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 12h4l2-6 4 12 2-6h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Recent Activity
          </h3>
          <p>Your recent dashboard activities</p>
        </div>
      </div>

      <div className="activity-section__list">
        {activities.map((stat, index) => (
        <ActivityItem
          key={index}
          label={stat.label}
          status={stat.status}
          icon={stat.icon}
          tone={stat.tone}
        />
        ))}
      </div>
    </section>
  );
}
