'use client'

import { useState } from 'react'
import { Home, Map, MessageCircle, Info, Menu, X } from 'lucide-react'

interface MobileNavProps {
  onQuickAction: (query: string) => void
}

export default function MobileNav({ onQuickAction }: MobileNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const quickQueries = [
    { icon: <Home className="w-4 h-4" />, label: "Food Guide", query: "What are the must-try local foods in Bhubaneswar?" },
    { icon: <Map className="w-4 h-4" />, label: "Places", query: "Show me the best places to visit in Bhubaneswar" },
    { icon: <MessageCircle className="w-4 h-4" />, label: "Learn Odia", query: "Teach me essential Odia phrases for daily use" },
    { icon: <Info className="w-4 h-4" />, label: "Culture", query: "Tell me about Bhubaneswar culture and traditions" }
  ]

  const handleQuickQuery = (query: string) => {
    onQuickAction(query)
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-4 gap-1 p-2">
          {quickQueries.map((item, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuery(item.query)}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="text-bhubaneswar-600 mb-1">
                {item.icon}
              </div>
              <span className="text-xs text-gray-600 text-center leading-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Action Button for Menu */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-gradient-to-r from-bhubaneswar-500 to-orange-500 text-white rounded-full shadow-lg flex items-center justify-center z-50 hover:shadow-xl transition-all duration-300"
      >
        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Slide-up Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 transform transition-transform duration-300">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {[
                "Best street food near Unit 4",
                "Morning food options in Old Town", 
                "What does 'Kemiti achanti?' mean?",
                "Places to visit during monsoon",
                "Learn Odia greetings",
                "Peaceful spots in Bhubaneswar"
              ].map((query, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuery(query)}
                  className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-bhubaneswar-50 transition-colors"
                >
                  <span className="text-sm text-gray-700">{query}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}