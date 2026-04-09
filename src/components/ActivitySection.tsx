import { ActivityItem } from "./ActivityItem";


export function ActivitySection() {
  const activities = [
    { label: "1", status: "active", icon: "#" },
    { label: "2", status: "now", icon: "#" },
  ];
  return (
  <section>
    <div>
        <span>icon</span>
        <h3>Recent Activity</h3>
        <p>Your recent dashboard activities</p>
    </div>
    {activities.map((stat, index) => (
        <ActivityItem
          key={index}
          label={stat.label}
          status={stat.status}
          icon={stat.icon}
        />
      )
    )}
  </section>
)
}
