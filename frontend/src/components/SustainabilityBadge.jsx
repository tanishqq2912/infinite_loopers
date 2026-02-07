import { getSustainabilityBadge } from '../utils/helpers';

export default function SustainabilityBadge({ score }) {
  const badge = getSustainabilityBadge(score);

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${badge.color} text-deep-blue font-bold text-sm shadow-lg`}>
      <span className="mr-2">🏆</span>
      <span>{badge.label}</span>
      <span className="ml-2 text-xs opacity-80">({score})</span>
    </div>
  );
}
