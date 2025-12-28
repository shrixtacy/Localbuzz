'use client'

import { LucideIcon } from 'lucide-react'

interface QuickActionCardProps {
  icon: LucideIcon
  title: string
  description: string
  query: string
  gradient: string
  onClick: (query: string) => void
}

export default function QuickActionCard({ 
  icon: Icon, 
  title, 
  description, 
  query, 
  gradient, 
  onClick 
}: QuickActionCardProps) {
  return (
    <button
      onClick={() => onClick(query)}
      className={`group relative overflow-hidden rounded-xl p-4 text-left transition-all duration-300 hover:scale-105 hover:shadow-lg ${gradient}`}
    >
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-semibold text-white text-sm">{title}</h3>
        </div>
        <p className="text-white/90 text-xs leading-relaxed">{description}</p>
      </div>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  )
}