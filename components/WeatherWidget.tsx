'use client'

import { useState, useEffect } from 'react'
import { Sun, Cloud, CloudRain, Snowflake } from 'lucide-react'

interface WeatherInfo {
  season: string
  icon: React.ReactNode
  suggestion: string
  color: string
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherInfo | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const getSeasonalInfo = (): WeatherInfo => {
      const month = new Date().getMonth() + 1 // 1-12
      
      if (month >= 3 && month <= 6) {
        return {
          season: 'Summer',
          icon: <Sun className="w-5 h-5" />,
          suggestion: 'Try cooling Pana or Lassi!',
          color: 'text-orange-500'
        }
      } else if (month >= 7 && month <= 9) {
        return {
          season: 'Monsoon',
          icon: <CloudRain className="w-5 h-5" />,
          suggestion: 'Perfect for hot Pakoda & Tea!',
          color: 'text-blue-500'
        }
      } else {
        return {
          season: 'Winter',
          icon: <Cloud className="w-5 h-5" />,
          suggestion: 'Enjoy warm Gur Pitha!',
          color: 'text-gray-600'
        }
      }
    }

    setWeather(getSeasonalInfo())
  }, [])

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted || !weather) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-bhubaneswar-200 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-32 mb-1 animate-pulse"></div>
            <div className="h-3 bg-gray-200 rounded w-40 animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-bhubaneswar-200 mb-4">
      <div className="flex items-center space-x-3">
        <div className={weather.color}>
          {weather.icon}
        </div>
        <div>
          <h3 className="font-semibold text-gray-800">{weather.season} in Bhubaneswar</h3>
          <p className="text-sm text-gray-600">{weather.suggestion}</p>
        </div>
      </div>
    </div>
  )
}