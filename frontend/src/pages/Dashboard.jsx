import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import { FaStar, FaAward, FaCheckCircle } from 'react-icons/fa'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [reports, setReports] = useState([])
  const [listings, setListings] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, reportsRes, listingsRes] = await Promise.all([
        axios.get('/api/dashboard/stats'),
        axios.get('/api/garbage-reports/my-reports'),
        axios.get('/api/listings/my-listings')
      ])
      setStats(statsRes.data)
      setReports(reportsRes.data)
      setListings(listingsRes.data)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    }
  }

  const markAsCleaned = async (reportId) => {
    try {
      await axios.patch(`/api/garbage-reports/${reportId}/clean`)
      fetchDashboardData()
    } catch (error) {
      console.error('Failed to mark as cleaned:', error)
    }
  }

  return (
    <div className="pt-20 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass-strong p-6 rounded-2xl mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}</h1>
          <p className="text-cyan-light">Role: {user?.role}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="glass p-6 rounded-2xl bio-glow">
            <FaStar className="text-4xl text-cyan-glow mb-2" />
            <h3 className="text-2xl font-bold">{stats?.sustainabilityScore || 0}</h3>
            <p className="text-cyan-light">Sustainability Score</p>
          </div>
          <div className="glass p-6 rounded-2xl bio-glow">
            <FaAward className="text-4xl text-cyan-glow mb-2" />
            <h3 className="text-2xl font-bold">{stats?.points || 0}</h3>
            <p className="text-cyan-light">Points Earned</p>
          </div>
          <div className="glass p-6 rounded-2xl bio-glow">
            <FaCheckCircle className="text-4xl text-cyan-glow mb-2" />
            <h3 className="text-2xl font-bold">{stats?.completedActions || 0}</h3>
            <p className="text-cyan-light">Actions Completed</p>
          </div>
        </div>

        {user?.role === 'official' && reports.length > 0 && (
          <div className="glass-strong p-6 rounded-2xl mb-8">
            <h2 className="text-2xl font-bold mb-4">Pending Garbage Reports</h2>
            <div className="space-y-4">
              {reports.map(report => (
                <div key={report._id} className="glass p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{report.location.address}</p>
                    <p className="text-sm text-cyan-light">Reported by: {report.reportedBy?.name}</p>
                  </div>
                  {report.status === 'pending' && (
                    <button
                      onClick={() => markAsCleaned(report._id)}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-semibold hover:shadow-lg transition-smooth"
                    >
                      Mark as Cleaned
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {user?.role === 'fisher' && (
          <div className="glass-strong p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">My Listings</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map(listing => (
                <div key={listing._id} className="glass p-4 rounded-lg">
                  <h3 className="font-bold text-lg">{listing.species}</h3>
                  <p className="text-cyan-light">{listing.quantity} kg</p>
                  <p className="text-cyan-glow font-semibold">₹{listing.price}/kg</p>
                  <p className="text-sm mt-2">Status: {listing.status}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
