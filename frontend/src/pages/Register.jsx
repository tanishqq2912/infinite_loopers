import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer'
  })
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(formData)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center px-4">
      <div className="glass-strong p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-glow to-bio-cyan bg-clip-text text-transparent">
          Join OceanLink
        </h2>
        {error && (
          <div className="bg-warning-red/20 border border-warning-red text-warning-red p-3 rounded-lg mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none transition-smooth"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none transition-smooth"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none transition-smooth"
            required
          />
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none transition-smooth"
          >
            <option value="buyer">Buyer/Common User</option>
            <option value="fisher">Fisher</option>
            <option value="official">Government/NGO Official</option>
          </select>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg hover:shadow-cyan-glow/50 transition-smooth"
          >
            Register
          </button>
        </form>
        <p className="text-center mt-4 text-cyan-light">
          Already have an account? <Link to="/login" className="text-cyan-glow hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
