import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaWater, FaUser, FaSignOutAlt } from 'react-icons/fa'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="glass-strong fixed top-0 left-0 right-0 z-50 transition-smooth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <FaWater className="text-3xl text-cyan-glow group-hover:animate-pulse" />
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-glow to-cyan-light bg-clip-text text-transparent">
              OceanLink
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/marketplace" className="nav-link">Marketplace</Link>
            <Link to="/garbage-map" className="nav-link">Garbage Map</Link>
            <Link to="/knowledge-hub" className="nav-link">Knowledge Hub</Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link flex items-center space-x-1">
                  <FaUser />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-4 py-2 rounded-lg glass hover:bio-glow transition-smooth"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-semibold hover:shadow-lg hover:shadow-cyan-glow/50 transition-smooth"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        .nav-link {
          @apply text-cyan-light hover:text-cyan-glow transition-smooth relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #00d9ff, #00ffff);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </nav>
  )
}
