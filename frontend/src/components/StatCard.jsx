export function StatCard({ label, value, tone = "green", icon: Icon }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div>
        <p>{label}</p>
        <strong>{value ?? 0}</strong>
      </div>
      {Icon ? <Icon size={24} /> : null}
    </div>
  );
}
