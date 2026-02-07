import { FaStar } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

export default function ListingCard({ listing, onPurchase, canPurchase }) {
  return (
    <div className="glass rounded-2xl overflow-hidden hover:scale-105 hover:bio-glow transition-smooth cursor-pointer group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold group-hover:text-cyan-glow transition-smooth">
            {listing.species}
          </h3>
          <div className="flex items-center space-x-1">
            <FaStar className="text-cyan-glow" />
            <span className="font-semibold">{listing.seller?.sustainabilityScore || 0}</span>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <p className="text-cyan-light">
            <span className="font-semibold">{listing.quantity} kg</span> available
          </p>
          <p className="text-3xl font-bold text-cyan-glow">
            {formatCurrency(listing.price)}/kg
          </p>
        </div>
        
        {listing.description && (
          <p className="text-sm text-cyan-light mb-4 line-clamp-2">
            {listing.description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <p className="text-xs text-cyan-light/70">
            Seller: {listing.seller?.name}
          </p>
          
          {listing.status === 'available' && canPurchase && (
            <button
              onClick={() => onPurchase(listing._id)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-semibold hover:shadow-lg transition-smooth"
            >
              Purchase
            </button>
          )}
          
          {listing.status === 'sold' && (
            <span className="px-4 py-2 rounded-lg bg-ocean-mid text-cyan-light text-sm">
              Sold Out
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
