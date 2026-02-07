import { useState, useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

export default function Toast({ message, type = 'info', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <FaCheckCircle className="text-green-400" />,
    error: <FaExclamationCircle className="text-warning-red" />,
    info: <FaInfoCircle className="text-cyan-glow" />
  };

  const bgColors = {
    success: 'bg-green-900/80',
    error: 'bg-red-900/80',
    info: 'bg-ocean-mid/80'
  };

  return (
    <div
      className={`fixed top-20 right-6 z-50 glass-strong rounded-lg p-4 min-w-[300px] shadow-2xl transition-smooth ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className="text-2xl">{icons[type]}</div>
        <p className="flex-1 text-sm">{message}</p>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="text-cyan-light hover:text-cyan-glow transition-smooth"
        >
          <FaTimes />
        </button>
      </div>
    </div>
  );
}
