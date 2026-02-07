import { FaWater, FaFish, FaRecycle, FaLeaf } from 'react-icons/fa'

export default function KnowledgeHub() {
  const sections = [
    {
      icon: FaWater,
      title: 'UN SDG 14: Life Below Water',
      content: 'Conserve and sustainably use the oceans, seas and marine resources for sustainable development.'
    },
    {
      icon: FaFish,
      title: 'Sustainable Fishing Practices',
      content: 'Use selective fishing gear, respect catch limits, avoid endangered species, and follow seasonal restrictions.'
    },
    {
      icon: FaRecycle,
      title: 'Ocean Pollution Prevention',
      content: 'Reduce plastic use, properly dispose of waste, participate in beach cleanups, and report illegal dumping.'
    },
    {
      icon: FaLeaf,
      title: 'Marine Ecosystem Protection',
      content: 'Protect coral reefs, mangroves, and seagrass beds. Support marine protected areas and conservation efforts.'
    }
  ]

  const endangeredSpecies = [
    'Bluefin Tuna', 'Vaquita', 'Whale Shark', 'Hammerhead Shark',
    'Sawfish', 'Sturgeon', 'European Eel', 'Napoleon Wrasse'
  ]

  return (
    <div className="pt-20 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-glow to-bio-cyan bg-clip-text text-transparent">
          SDG-14 Knowledge Hub
        </h1>
        <p className="text-center text-cyan-light mb-12 text-lg">
          Learn about marine conservation and sustainable practices
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {sections.map((section, idx) => (
            <div key={idx} className="glass-strong p-8 rounded-2xl hover:bio-glow transition-smooth">
              <section.icon className="text-5xl text-cyan-glow mb-4" />
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              <p className="text-cyan-light leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        <div className="glass-strong p-8 rounded-2xl mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Endangered Marine Species</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {endangeredSpecies.map((species, idx) => (
              <div key={idx} className="glass p-4 rounded-lg text-center bio-glow-red">
                <p className="font-semibold">{species}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-warning-red mt-6 font-semibold">
            ⚠️ These species are protected. Catching or trading them is illegal.
          </p>
        </div>

        <div className="glass-strong p-8 rounded-2xl">
          <h2 className="text-3xl font-bold mb-6">Best Practices for Fishers</h2>
          <ul className="space-y-4 text-cyan-light">
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Use selective fishing methods that minimize bycatch</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Respect marine protected areas and no-fishing zones</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Follow seasonal fishing restrictions to allow species to reproduce</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Report and release endangered species immediately</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Maintain accurate catch records and participate in data collection</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-cyan-glow text-xl">•</span>
              <span>Properly dispose of fishing gear and marine debris</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
