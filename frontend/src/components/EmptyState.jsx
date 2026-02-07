export default function EmptyState({ icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl mb-4 opacity-50">{icon}</div>
      <h3 className="text-2xl font-bold mb-2 text-cyan-light">{title}</h3>
      <p className="text-cyan-light/70 mb-6 text-center max-w-md">{message}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
