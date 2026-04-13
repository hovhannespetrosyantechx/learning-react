import { StatCard } from "./StatCard";
import { useUser } from "../context/UserContext";

export function CardGrid() {
  const { currentUser } = useUser();
  const statsData = [
    {
      label: "Profile",
      value: currentUser?.username ?? "N/A",
      icon: "profile",
      status: "Active user",
    },
    {
      label: "Email",
      value: currentUser?.email ?? "N/A",
      icon: "email",
      status: "Verified account",
    },
    {
      label: "Last Login",
      value: "Today",
      icon: "calendar",
      status: "Session active",
    },
  ];
  return (
    <section className="stats-grid">
      {statsData.map((stat, index) => (
        <StatCard
          key={index}
          label={stat.label}
          value={stat.value}
          icon={stat.icon}
          status={stat.status}
        />
      ))}
    </section>
  );
}
