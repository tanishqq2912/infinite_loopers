export default function StatsCard({ icon: Icon, value, label, color = 'cyan-glow' }) {
  return (
    <div className="glass p-6 rounded-2xl bio-glow transition-smooth hover:scale-105">
      <Icon className={`text-5xl text-${color} mb-4`} />
      <h3 className="text-3xl font-bold mb-2">{value}</h3>
      <p className="text-cyan-light">{label}</p>
    </div>
  );
}
