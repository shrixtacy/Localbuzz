'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Utensils, MessageCircle, Clock, MapPin, Sunrise, Coffee, Moon, CloudRain } from 'lucide-react'
import axios from 'axios'
import Header from '../components/Header'
import ChatMessage from '../components/ChatMessage'
import QuickActionCard from '../components/QuickActionCard'
import TypingIndicator from '../components/TypingIndicator'
import WeatherWidget from '../components/WeatherWidget'
import FeatureShowcase from '../components/FeatureShowcase'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface QuickAction {
  icon: any
  title: string
  description: string
  query: string
  gradient: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🙏 Namaskar! I'm your local Bhubaneswar guide. Ask me about authentic street food, hidden local spots, Odia phrases, or anything about our beautiful Temple City. Kemiti achanti?",
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const quickActions: QuickAction[] = [
    {
      icon: Utensils,
      title: "Evening Snacks",
      description: "Discover the best dahibara aloodum and bara ghuguni spots",
      query: "What are the best evening snacks in Bhubaneswar?",
      gradient: "bg-gradient-to-br from-orange-500 to-red-500"
    },
    {
      icon: MapPin,
      title: "Patia Area Guide",
      description: "Student-friendly places, food, and hangout spots",
      query: "Tell me about good places to visit and eat near Patia",
      gradient: "bg-gradient-to-br from-blue-500 to-purple-500"
    },
    {
      icon: MessageCircle,
      title: "Learn Odia",
      description: "Common phrases, greetings, and local expressions",
      query: "Teach me some useful Odia phrases for daily conversation",
      gradient: "bg-gradient-to-br from-green-500 to-teal-500"
    },
    {
      icon: Sunrise,
      title: "Morning Foods",
      description: "Traditional breakfast options and where to find them",
      query: "What do locals eat for breakfast in Bhubaneswar?",
      gradient: "bg-gradient-to-br from-yellow-500 to-orange-500"
    },
    {
      icon: Coffee,
      title: "Old Town Culture",
      description: "Temple visits, traditional sweets, and cultural spots",
      query: "Guide me through Old Town area - temples, food, and culture",
      gradient: "bg-gradient-to-br from-amber-600 to-orange-600"
    },
    {
      icon: CloudRain,
      title: "Monsoon Special",
      description: "Rainy day foods, indoor activities, and cozy spots",
      query: "What are the best things to do and eat during monsoon in Bhubaneswar?",
      gradient: "bg-gradient-to-br from-indigo-500 to-blue-600"
    }
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)

    try {
      const response = await axios.post('/api/chat', {
        message: text.trim()
      })

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.response,
        isUser: false,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry bhai, there's some technical issue. Please try again! 🔧",
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(inputText)
  }

  const handleQuickAction = (query: string) => {
    sendMessage(query)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Enhanced Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Weather Widget */}
        <WeatherWidget />

        {/* Feature Showcase */}
        <FeatureShowcase />

        {/* Quick Actions Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Explore Bhubaneswar</h2>
            <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full shadow-sm">
              🏛️ Temple City Guide
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <QuickActionCard
                key={index}
                icon={action.icon}
                title={action.title}
                description={action.description}
                query={action.query}
                gradient={action.gradient}
                onClick={handleQuickAction}
              />
            ))}
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-bhubaneswar-500 to-orange-500 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h3 className="text-white font-semibold">Chat with Local Guide</h3>
              </div>
              <div className="text-white/80 text-sm">
                Authentic • Local • Helpful
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-96 md:h-[500px] overflow-y-auto p-6 bg-gradient-to-b from-gray-50 to-white">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-100 bg-white p-4">
            <form onSubmit={handleSubmit} className="flex space-x-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about local food, places, culture, or Odia phrases..."
                  className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bhubaneswar-500 focus:border-transparent bg-gray-50 transition-all"
                  disabled={isLoading}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  💬
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="px-6 py-3 bg-gradient-to-r from-bhubaneswar-500 to-orange-500 text-white rounded-xl hover:from-bhubaneswar-600 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-bhubaneswar-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            
            {/* Input Helper */}
            <div className="mt-2 text-xs text-gray-500 text-center">
              Try: "Best street food near Unit 4" or "What does 'Kemiti achanti?' mean?"
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <p className="text-sm text-gray-600">
              Exclusively focused on authentic Bhubaneswar local culture & food
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}