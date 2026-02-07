import { Link } from 'react-router-dom'
import { FaFish, FaMapMarkedAlt, FaBook, FaUsers } from 'react-icons/fa'

export default function Home() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-glow via-bio-cyan to-cyan-light bg-clip-text text-transparent animate-shimmer">
          Protecting Our Oceans Together
        </h1>
        <p className="text-xl text-cyan-light mb-8 max-w-3xl mx-auto">
          OceanLink connects fishers, buyers, and conservationists in a sustainable marketplace
          dedicated to UN SDG 14: Life Below Water
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/register"
            className="px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold text-lg hover:shadow-2xl hover:shadow-cyan-glow/50 transition-smooth bio-glow"
          >
            Get Started
          </Link>
          <Link
            to="/knowledge-hub"
            className="px-8 py-4 rounded-lg glass-strong hover:bio-glow transition-smooth"
          >
            Learn More
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: FaFish, title: 'P2P Marketplace', desc: 'Trade sustainable catches directly' },
          { icon: FaMapMarkedAlt, title: 'Garbage Mapping', desc: 'Report and track ocean waste' },
          { icon: FaBook, title: 'Knowledge Hub', desc: 'Learn conservation practices' },
          { icon: FaUsers, title: 'Community Driven', desc: 'Reward sustainable behavior' }
        ].map((feature, idx) => (
          <div key={idx} className="glass p-6 rounded-2xl hover:bio-glow transition-smooth hover:scale-105">
            <feature.icon className="text-5xl text-cyan-glow mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-cyan-light text-sm">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
