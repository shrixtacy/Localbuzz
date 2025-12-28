'use client'

import { MapPin, Utensils, MessageSquare, Clock, Heart, Star } from 'lucide-react'

export default function FeatureShowcase() {
  const features = [
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "Authentic Street Food",
      description: "Discover hidden gems like Dahibara Aloodum, Bara Ghuguni, and Pakhala Bhata",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Local Area Expertise",
      description: "Navigate Old Town, Unit 4, Patia, and Dhauli like a true local",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Odia Language Guide",
      description: "Learn essential phrases, greetings, and cultural expressions",
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Time-Aware Suggestions",
      description: "Get recommendations based on current time and weather",
      gradient: "from-yellow-500 to-orange-500"
    }
  ]

  const stats = [
    { number: "1000+", label: "Years of Heritage", icon: <Heart className="w-4 h-4" /> },
    { number: "50+", label: "Local Foods", icon: <Utensils className="w-4 h-4" /> },
    { number: "10+", label: "Key Areas", icon: <MapPin className="w-4 h-4" /> },
    { number: "100%", label: "Authentic", icon: <Star className="w-4 h-4" /> }
  ]

  return (
    <div className="mb-8">
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group"
          >
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform duration-300`}>
              {feature.icon}
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Stats Bar */}
      <div className="bg-gradient-to-r from-bhubaneswar-500 to-orange-500 rounded-xl p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <div className="text-white/80">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white">{stat.number}</div>
              </div>
              <div className="text-white/90 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}