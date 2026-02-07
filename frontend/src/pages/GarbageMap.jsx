import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import axios from 'axios'
import { FaMapMarkerAlt } from 'react-icons/fa'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function LocationMarker({ onLocationSelect }) {
  const [position, setPosition] = useState(null)
  
  useMapEvents({
    click(e) {
      setPosition(e.latlng)
      onLocationSelect(e.latlng)
    },
  })

  return position === null ? null : (
    <Marker position={position}>
      <Popup>Selected location</Popup>
    </Marker>
  )
}

export default function GarbageMap() {
  const [reports, setReports] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [formData, setFormData] = useState({
    description: '',
    severity: 'medium'
  })

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const response = await axios.get('/api/garbage-reports')
      setReports(response.data)
    } catch (error) {
      console.error('Failed to fetch reports:', error)
    }
  }

  const handleSubmitReport = async (e) => {
    e.preventDefault()
    if (!selectedLocation) return

    try {
      await axios.post('/api/garbage-reports', {
        ...formData,
        location: {
          type: 'Point',
          coordinates: [selectedLocation.lng, selectedLocation.lat]
        }
      })
      setShowForm(false)
      setFormData({ description: '', severity: 'medium' })
      setSelectedLocation(null)
      fetchReports()
    } catch (error) {
      console.error('Failed to submit report:', error)
    }
  }

  return (
    <div className="pt-20 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-glow to-bio-cyan bg-clip-text text-transparent">
            Ocean Garbage Map
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth"
          >
            <FaMapMarkerAlt />
            <span>Report Garbage</span>
          </button>
        </div>

        {showForm && (
          <div className="glass-strong p-6 rounded-2xl mb-6">
            <h2 className="text-2xl font-bold mb-4">Report New Garbage Location</h2>
            <p className="text-cyan-light mb-4">Click on the map to select a location</p>
            <form onSubmit={handleSubmitReport} className="space-y-4">
              <textarea
                placeholder="Description of garbage found"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none"
                rows="3"
                required
              />
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none"
              >
                <option value="low">Low Severity</option>
                <option value="medium">Medium Severity</option>
                <option value="high">High Severity</option>
              </select>
              <button
                type="submit"
                disabled={!selectedLocation}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth disabled:opacity-50"
              >
                Submit Report
              </button>
            </form>
          </div>
        )}

        <div className="glass-strong rounded-2xl overflow-hidden" style={{ height: '600px' }}>
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {showForm && <LocationMarker onLocationSelect={setSelectedLocation} />}
            {reports.map(report => (
              <Marker
                key={report._id}
                position={[report.location.coordinates[1], report.location.coordinates[0]]}
              >
                <Popup>
                  <div className="text-deep-blue">
                    <p className="font-bold">{report.description}</p>
                    <p className="text-sm">Severity: {report.severity}</p>
                    <p className="text-sm">Status: {report.status}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  )
}
