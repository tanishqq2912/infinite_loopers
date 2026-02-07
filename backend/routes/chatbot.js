const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// System prompts for different languages
const systemPrompts = {
  en: `You are an AI assistant for OceanLink, a sustainable fishing marketplace platform. 
You help fishers, buyers, and officials with:
- Fish market prices and trends
- Sustainable fishing practices and regulations
- Marine conservation and SDG 14 goals
- Endangered species information
- Best fishing practices and gear recommendations

Current marketplace data:
- Tuna: ₹800/kg (High demand)
- Mackerel: ₹400/kg (Moderate demand)
- Sardines: ₹200/kg (Moderate demand)
- Pomfret: ₹1200/kg (High demand)
- Prawns: ₹1500/kg (High demand)

Keep responses concise, helpful, and focused on sustainable fishing and marine conservation.`,
  
  hi: `आप OceanLink के लिए एक AI सहायक हैं, जो एक टिकाऊ मछली पकड़ने का बाजार मंच है।
आप मछुआरों, खरीदारों और अधिकारियों की मदद करते हैं।
संक्षिप्त, सहायक उत्तर दें और टिकाऊ मछली पकड़ने पर ध्यान केंद्रित करें।`,
  
  ta: `நீங்கள் OceanLink க்கான AI உதவியாளர், இது ஒரு நிலையான மீன்பிடி சந்தை தளம்.
மீனவர்கள், வாங்குபவர்கள் மற்றும் அதிகாரிகளுக்கு உதவுகிறீர்கள்.`,
  
  bn: `আপনি OceanLink এর জন্য একটি AI সহায়ক, যা একটি টেকসই মাছ ধরার বাজার প্ল্যাটফর্ম।
আপনি জেলে, ক্রেতা এবং কর্মকর্তাদের সাহায্য করেন।`
};

// Fallback responses if AI fails
const fallbackResponses = {
  en: "I'm here to help with sustainable fishing practices, market prices, and marine conservation. Could you please rephrase your question?",
  hi: "मैं टिकाऊ मछली पकड़ने, बाजार मूल्य और समुद्री संरक्षण में मदद के लिए यहां हूं।",
  ta: "நிலையான மீன்பிடித்தல், சந்தை விலைகள் மற்றும் கடல் பாதுகாப்பில் உதவ நான் இங்கே இருக்கிறேன்.",
  bn: "আমি টেকসই মাছ ধরা, বাজার মূল্য এবং সামুদ্রিক সংরক্ষণে সাহায্য করতে এখানে আছি।"
};

router.post('/query', async (req, res, next) => {
  try {
    const { message, language = 'en' } = req.body;

    // Try Gemini AI first if API key is available
    if (process.env.GEMINI_API_KEY) {
      try {
        const response = await getGeminiResponse(message, language);
        return res.json({ response });
      } catch (error) {
        console.error('Gemini API error:', error.message);
        // Fall through to smart response
      }
    }

    // Check if other AI APIs are configured
    if (process.env.OPENAI_API_KEY) {
      try {
        const response = await getOpenAIResponse(message, language);
        return res.json({ response });
      } catch (error) {
        console.error('OpenAI API error:', error.message);
      }
    }

    if (process.env.HUGGINGFACE_API_KEY) {
      try {
        const response = await getHuggingFaceResponse(message, language);
        return res.json({ response });
      } catch (error) {
        console.error('Hugging Face API error:', error.message);
      }
    }

    // Fallback to smart response
    const response = generateSmartResponse(message, language);
    res.json({ response });
  } catch (err) {
    console.error('Chatbot error:', err);
    const response = generateSmartResponse(req.body.message, req.body.language || 'en');
    res.json({ response });
  }
});

// Smart response generator with keyword matching
function generateSmartResponse(message, language) {
  const lowerMessage = message.toLowerCase();
  
  const responses = {
    en: {
      price: 'Current market prices in our marketplace:\n• Tuna: ₹800/kg (High demand)\n• Mackerel: ₹400/kg\n• Sardines: ₹200/kg\n• Pomfret: ₹1200/kg (Premium)\n• Prawns: ₹1500/kg (High demand)',
      demand: 'Current market demand:\n• High: Tuna, Pomfret, Prawns\n• Moderate: Mackerel, Sardines\n\nTip: High-demand species fetch better prices but require sustainable practices.',
      sustainable: 'Sustainable fishing practices:\n• Use selective fishing gear\n• Respect size limits and quotas\n• Avoid overfishing zones\n• Release juvenile fish\n• Report illegal fishing\n• Follow seasonal restrictions',
      endangered: 'Endangered species in Indian waters:\n• Whale Sharks\n• Sea Turtles\n• Dugongs\n• Certain shark species\n\nNever catch or trade these species. Report sightings to authorities.',
      default: 'I can help with:\n• Fish market prices\n• Sustainable fishing practices\n• Endangered species info\n• Market demand trends\n• Conservation tips\n\nWhat would you like to know?'
    },
    hi: {
      price: 'वर्तमान बाजार मूल्य:\n• टूना: ₹800/किग्रा\n• मैकेरल: ₹400/किग्रा\n• सार्डिन: ₹200/किग्रा\n• पोम्फ्रेट: ₹1200/किग्रा\n• झींगा: ₹1500/किग्रा',
      demand: 'उच्च मांग: टूना, पोम्फ्रेट, झींगा\nमध्यम मांग: मैकेरल, सार्डिन',
      sustainable: 'टिकाऊ मछली पकड़ने की प्रथाएं:\n• चयनात्मक गियर का उपयोग करें\n• आकार सीमा का सम्मान करें\n• अत्यधिक मछली पकड़ने से बचें',
      endangered: 'लुप्तप्राय प्रजातियां: व्हेल शार्क, समुद्री कछुए, डुगोंग\nइन्हें कभी न पकड़ें।',
      default: 'मैं मछली की कीमतों, टिकाऊ प्रथाओं और संरक्षण में मदद कर सकता हूं।'
    },
    ta: {
      price: 'தற்போதைய சந்தை விலைகள்:\n• டுனா: ₹800/கிலோ\n• கானாங்கெளுத்தி: ₹400/கிலோ\n• சார்டின்: ₹200/கிலோ',
      demand: 'அதிக தேவை: டுனா, பாம்ஃப்ரெட், இறால்',
      sustainable: 'நிலையான மீன்பிடி நடைமுறைகள்:\n• தேர்ந்தெடுக்கப்பட்ட கருவிகள்\n• அளவு வரம்புகளை மதிக்கவும்',
      endangered: 'அழிந்துவரும் இனங்கள்: திமிங்கல சுறா, கடல் ஆமைகள்',
      default: 'மீன் விலைகள், நிலையான நடைமுறைகள் மற்றும் பாதுகாப்பில் உதவ முடியும்.'
    },
    bn: {
      price: 'বর্তমান বাজার মূল্য:\n• টুনা: ₹800/কেজি\n• ম্যাকেরেল: ₹400/কেজি\n• সার্ডিন: ₹200/কেজি',
      demand: 'উচ্চ চাহিদা: টুনা, পমফ্রেট, চিংড়ি',
      sustainable: 'টেকসই মাছ ধরার অনুশীলন:\n• নির্বাচনী গিয়ার ব্যবহার করুন\n• আকার সীমা মেনে চলুন',
      endangered: 'বিপন্ন প্রজাতি: তিমি হাঙর, সামুদ্রিক কচ্ছপ',
      default: 'আমি মাছের দাম, টেকসই অনুশীলন এবং সংরক্ষণে সাহায্য করতে পারি।'
    }
  };

  const langResponses = responses[language] || responses.en;

  // Keyword matching
  if (lowerMessage.match(/price|cost|rate|दाम|விலை|মূল্য|कीमत/)) {
    return langResponses.price;
  }
  if (lowerMessage.match(/demand|market|मांग|தேவை|চাহিদা|बाजार/)) {
    return langResponses.demand;
  }
  if (lowerMessage.match(/sustain|practice|eco|green|टिकाऊ|நிலையான|টেকসই|प्रथा/)) {
    return langResponses.sustainable;
  }
  if (lowerMessage.match(/endanger|extinct|protect|rare|लुप्त|அழிந்து|বিপন্ন|संरक्षित/)) {
    return langResponses.endangered;
  }

  return langResponses.default;
}

// Gemini AI integration (Google's free AI)
async function getGeminiResponse(message, language) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const systemContext = systemPrompts[language] || systemPrompts.en;
  const prompt = `${systemContext}\n\nUser question: ${message}\n\nProvide a helpful, concise response:`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

// OpenAI integration
async function getOpenAIResponse(message, language) {
  const fetch = (await import('node-fetch')).default;
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompts[language] || systemPrompts.en },
        { role: 'user', content: message }
      ],
      max_tokens: 200,
      temperature: 0.7
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// Hugging Face integration (free alternative)
async function getHuggingFaceResponse(message, language) {
  const fetch = (await import('node-fetch')).default;
  
  const prompt = `${systemPrompts[language]}\n\nUser: ${message}\nAssistant:`;
  
  const response = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { max_new_tokens: 200, temperature: 0.7 }
    })
  });

  const data = await response.json();
  return data[0].generated_text.split('Assistant:')[1].trim();
}

module.exports = router;
