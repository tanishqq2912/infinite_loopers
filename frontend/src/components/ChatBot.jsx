import { useState } from 'react'
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa'
import axios from 'axios'

const ENDANGERED_SPECIES = [
  'bluefin tuna', 'atlantic bluefin', 'vaquita', 'whale shark', 'hammerhead shark',
  'sawfish', 'sturgeon', 'beluga sturgeon', 'european eel', 'goliath grouper',
  'napoleon wrasse', 'humphead wrasse', 'red handfish', 'angel shark'
]

const translations = {
  en: {
    title: 'AI Assistant',
    placeholder: 'Ask about fish prices, demand, or sustainability...',
    warning: '⚠️ WARNING: This species is endangered or protected!',
    greeting: 'Hello! I can help you with fish market data, sustainable practices, and species information.'
  },
  hi: {
    title: 'एआई सहायक',
    placeholder: 'मछली की कीमतों, मांग या स्थिरता के बारे में पूछें...',
    warning: '⚠️ चेतावनी: यह प्रजाति लुप्तप्राय या संरक्षित है!',
    greeting: 'नमस्ते! मैं मछली बाजार डेटा, टिकाऊ प्रथाओं और प्रजाति जानकारी में मदद कर सकता हूं।'
  },
  ta: {
    title: 'AI உதவியாளர்',
    placeholder: 'மீன் விலைகள், தேவை அல்லது நிலைத்தன்மை பற்றி கேளுங்கள்...',
    warning: '⚠️ எச்சரிக்கை: இந்த இனம் அழிந்து வரும் அல்லது பாதுகாக்கப்பட்டது!',
    greeting: 'வணக்கம்! மீன் சந்தை தரவு, நிலையான நடைமுறைகள் மற்றும் இன தகவல்களில் நான் உதவ முடியும்.'
  },
  bn: {
    title: 'এআই সহায়ক',
    placeholder: 'মাছের দাম, চাহিদা বা স্থায়িত্ব সম্পর্কে জিজ্ঞাসা করুন...',
    warning: '⚠️ সতর্কতা: এই প্রজাতি বিপন্ন বা সংরক্ষিত!',
    greeting: 'হ্যালো! আমি মাছের বাজার ডেটা, টেকসই অনুশীলন এবং প্রজাতির তথ্যে সাহায্য করতে পারি।'
  }
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [language, setLanguage] = useState('en')
  const [isWarning, setIsWarning] = useState(false)

  const t = translations[language]

  const checkEndangeredSpecies = (text) => {
    const lowerText = text.toLowerCase()
    return ENDANGERED_SPECIES.some(species => lowerText.includes(species))
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])

    const isEndangered = checkEndangeredSpecies(input)
    setIsWarning(isEndangered)

    try {
      const response = await axios.post('/api/chatbot/query', {
        message: input,
        language
      })

      const botMessage = {
        role: 'assistant',
        content: isEndangered 
          ? `${t.warning}\n\n${response.data.response}`
          : response.data.response,
        isWarning: isEndangered
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        isWarning: false
      }])
    }

    setInput('')
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-glow to-bio-cyan flex items-center justify-center shadow-lg hover:shadow-cyan-glow/50 transition-smooth z-50 ${isWarning ? 'bio-glow-red' : 'bio-glow'}`}
      >
        {isOpen ? <FaTimes className="text-2xl text-deep-blue" /> : <FaComments className="text-2xl text-deep-blue" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] glass-strong rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-glow to-bio-cyan p-4 flex justify-between items-center">
            <h3 className="text-deep-blue font-bold text-lg">{t.title}</h3>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-deep-blue text-cyan-light px-2 py-1 rounded text-sm"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="ta">தமிழ்</option>
              <option value="bn">বাংলা</option>
            </select>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-cyan-light text-sm opacity-70">{t.greeting}</div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-cyan-glow/20 ml-8'
                    : msg.isWarning
                    ? 'bg-warning-red/20 mr-8 bio-glow-red border border-warning-red'
                    : 'bg-ocean-mid/50 mr-8'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-cyan-glow/20">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                className="flex-1 bg-ocean-mid/50 border border-cyan-glow/30 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-glow"
              />
              <button
                onClick={handleSend}
                className="bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue p-2 rounded-lg hover:shadow-lg transition-smooth"
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
