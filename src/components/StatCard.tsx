
interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  status: string;
}

export const StatCard = ({ label, value, icon, status }: StatCardProps) => {
  return (
    <div className="stats-card">
      <div className="stats-card__icon">{icon}</div>
      <div className="stats-card__info">
        <span className="stats-card__label">{label}</span>
        <h3 className="stats-card__value">{value}</h3>
        <p className="stats-cad__status">{status}</p>
      </div>
    </div>
  );
};
