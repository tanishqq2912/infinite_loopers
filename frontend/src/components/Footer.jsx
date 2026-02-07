import { FaGithub, FaTwitter, FaLinkedin, FaHeart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="glass-strong mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-cyan-glow">OceanLink</h3>
            <p className="text-sm text-cyan-light">
              Protecting marine life through sustainable practices and community action.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-cyan-light">
              <li><a href="/marketplace" className="hover:text-cyan-glow transition-smooth">Marketplace</a></li>
              <li><a href="/garbage-map" className="hover:text-cyan-glow transition-smooth">Garbage Map</a></li>
              <li><a href="/knowledge-hub" className="hover:text-cyan-glow transition-smooth">Knowledge Hub</a></li>
              <li><a href="/dashboard" className="hover:text-cyan-glow transition-smooth">Dashboard</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-cyan-light">
              <li><a href="https://sdgs.un.org/goals/goal14" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-glow transition-smooth">UN SDG 14</a></li>
              <li><a href="#" className="hover:text-cyan-glow transition-smooth">About Us</a></li>
              <li><a href="#" className="hover:text-cyan-glow transition-smooth">Contact</a></li>
              <li><a href="#" className="hover:text-cyan-glow transition-smooth">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-2xl text-cyan-light hover:text-cyan-glow transition-smooth">
                <FaGithub />
              </a>
              <a href="#" className="text-2xl text-cyan-light hover:text-cyan-glow transition-smooth">
                <FaTwitter />
              </a>
              <a href="#" className="text-2xl text-cyan-light hover:text-cyan-glow transition-smooth">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-cyan-glow/20 pt-6 text-center text-sm text-cyan-light">
          <p className="flex items-center justify-center space-x-2">
            <span>Made with</span>
            <FaHeart className="text-warning-red animate-pulse" />
            <span>for our oceans</span>
          </p>
          <p className="mt-2">© 2026 OceanLink. All rights reserved. | UN SDG 14: Life Below Water</p>
        </div>
      </div>
    </footer>
  );
}
