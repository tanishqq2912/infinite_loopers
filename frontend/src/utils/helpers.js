import { ENDANGERED_SPECIES } from './constants';

// Check if a species is endangered
export const isEndangeredSpecies = (speciesName) => {
  if (!speciesName) return false;
  const lowerSpecies = speciesName.toLowerCase();
  return ENDANGERED_SPECIES.some(endangered => 
    lowerSpecies.includes(endangered) || endangered.includes(lowerSpecies)
  );
};

// Format currency
export const formatCurrency = (amount, currency = '₹') => {
  return `${currency}${amount.toLocaleString('en-IN')}`;
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Calculate sustainability badge
export const getSustainabilityBadge = (score) => {
  if (score >= 100) return { label: 'Ocean Guardian', color: 'from-cyan-glow to-bio-cyan' };
  if (score >= 75) return { label: 'Eco Champion', color: 'from-green-400 to-cyan-glow' };
  if (score >= 50) return { label: 'Sustainable', color: 'from-blue-400 to-cyan-light' };
  if (score >= 25) return { label: 'Growing', color: 'from-yellow-400 to-blue-400' };
  return { label: 'Beginner', color: 'from-gray-400 to-blue-300' };
};

// Validate email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Get severity color
export const getSeverityColor = (severity) => {
  switch (severity) {
    case 'high':
      return 'text-red-500 border-red-500';
    case 'medium':
      return 'text-yellow-500 border-yellow-500';
    case 'low':
      return 'text-green-500 border-green-500';
    default:
      return 'text-cyan-light border-cyan-light';
  }
};

// Get role display name
export const getRoleDisplayName = (role) => {
  const roleMap = {
    fisher: 'Fisher',
    buyer: 'Buyer',
    official: 'Government/NGO Official'
  };
  return roleMap[role] || role;
};

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};
