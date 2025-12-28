'use client'

import { MapPin, Users, Clock, Wifi } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const [currentTime, setCurrentTime] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-IN', { 
        timeZone: 'Asia/Kolkata',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }))
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="bg-gradient-to-r from-bhubaneswar-600 via-bhubaneswar-500 to-orange-500 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Bhubaneswar Local Guide</h1>
              <p className="text-white/80 text-sm">Your authentic companion to Temple City</p>
            </div>
          </div>

          {/* Status Info */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Current Time */}
            <div className="flex items-center space-x-2 text-white/90">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">
                {mounted ? currentTime : '--:--'}
              </span>
            </div>

            {/* Online Status */}
            <div className="flex items-center space-x-2 text-white/90">
              <Wifi className="w-4 h-4" />
              <span className="text-sm">Online</span>
            </div>

            {/* Local Guide Badge */}
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Local Expert</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Status Bar */}
        <div className="md:hidden mt-3 flex items-center justify-between text-white/80 text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{mounted ? currentTime : '--:--'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Wifi className="w-3 h-3" />
              <span>Online</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3" />
            <span>Local Expert</span>
          </div>
        </div>
      </div>
    </header>
  )
}