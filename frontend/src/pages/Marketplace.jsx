import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { FaStar, FaPlus } from 'react-icons/fa'

export default function Marketplace() {
  const { user } = useAuth()
  const [listings, setListings] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    species: '',
    quantity: '',
    price: '',
    description: ''
  })

  useEffect(() => {
    fetchListings()
  }, [])

  const fetchListings = async () => {
    try {
      const response = await axios.get('/api/listings')
      setListings(response.data)
    } catch (error) {
      console.error('Failed to fetch listings:', error)
    }
  }

  const handleCreateListing = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/listings', formData)
      setShowCreateForm(false)
      setFormData({ species: '', quantity: '', price: '', description: '' })
      fetchListings()
    } catch (error) {
      console.error('Failed to create listing:', error)
    }
  }

  const handlePurchase = async (listingId) => {
    try {
      await axios.post(`/api/listings/${listingId}/purchase`)
      fetchListings()
    } catch (error) {
      console.error('Failed to purchase:', error)
    }
  }

  return (
    <div className="pt-20 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-glow to-bio-cyan bg-clip-text text-transparent">
            Sustainable Fish Marketplace
          </h1>
          {user?.role === 'fisher' && (
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth"
            >
              <FaPlus />
              <span>New Listing</span>
            </button>
          )}
        </div>

        {showCreateForm && (
          <div className="glass-strong p-6 rounded-2xl mb-8">
            <h2 className="text-2xl font-bold mb-4">Create New Listing</h2>
            <form onSubmit={handleCreateListing} className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Fish Species"
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                className="px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none"
                required
              />
              <input
                type="number"
                placeholder="Quantity (kg)"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none"
                required
              />
              <input
                type="number"
                placeholder="Price per kg (₹)"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none"
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none md:col-span-2"
                rows="3"
              />
              <button
                type="submit"
                className="md:col-span-2 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth"
              >
                Create Listing
              </button>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map(listing => (
            <div
              key={listing._id}
              className="glass rounded-2xl overflow-hidden hover:scale-105 hover:bio-glow transition-smooth cursor-pointer group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">{listing.species}</h3>
                  <div className="flex items-center space-x-1">
                    <FaStar className="text-cyan-glow" />
                    <span>{listing.seller?.sustainabilityScore || 0}</span>
                  </div>
                </div>
                <p className="text-cyan-light mb-2">{listing.quantity} kg available</p>
                <p className="text-3xl font-bold text-cyan-glow mb-4">₹{listing.price}/kg</p>
                <p className="text-sm text-cyan-light mb-4">{listing.description}</p>
                <p className="text-xs text-cyan-light/70 mb-4">Seller: {listing.seller?.name}</p>
                {listing.status === 'available' && user?.role !== 'fisher' && (
                  <button
                    onClick={() => handlePurchase(listing._id)}
                    className="w-full py-2 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-semibold hover:shadow-lg transition-smooth"
                  >
                    Purchase
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
