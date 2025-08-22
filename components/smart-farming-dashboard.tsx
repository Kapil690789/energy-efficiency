"use client"

import { useState, useEffect } from "react"

interface Application {
  id: string
  title: string
  description: string
  icon: string
  color: string
  borderColor: string
  details: string
  status: 'online' | 'offline' | 'warning'
  value?: string
}

const applications: Application[] = [
  {
    id: "air-quality",
    title: "Air Quality",
    description: "Monitor atmospheric conditions and air pollution levels for optimal crop growth",
    icon: "🌬️",
    color: "from-green-400 to-green-600",
    borderColor: "border-green-500",
    details: "Real-time monitoring of CO2, humidity, temperature, and air pollutants",
    status: 'online',
    value: 'Good'
  },
  {
    id: "water-level",
    title: "Water Level",
    description: "Track water resources and irrigation requirements across farming areas",
    icon: "💧",
    color: "from-blue-400 to-blue-600",
    borderColor: "border-blue-500",
    details: "Automated water level detection and smart irrigation control systems",
    status: 'online',
    value: '78%'
  },
  {
    id: "soil-attributes",
    title: "Soil Attributes",
    description: "Analyze soil composition, pH levels, and nutrient content for better yields",
    icon: "🌱",
    color: "from-amber-400 to-amber-600",
    borderColor: "border-amber-500",
    details: "Soil moisture, pH, nitrogen, phosphorus, and potassium monitoring",
    status: 'warning',
    value: 'pH 6.2'
  },
  {
    id: "crop-health",
    title: "Crop's Health",
    description: "Monitor plant vitality and growth patterns using advanced sensors",
    icon: "🌾",
    color: "from-emerald-400 to-emerald-600",
    borderColor: "border-emerald-500",
    details: "Plant stress detection, growth rate monitoring, and health assessment",
    status: 'online',
    value: 'Excellent'
  },
  {
    id: "disease-detection",
    title: "Disease Detection",
    description: "Early identification of plant diseases and pest infestations",
    icon: "🔍",
    color: "from-red-400 to-red-600",
    borderColor: "border-red-500",
    details: "AI-powered image analysis for disease identification and prevention",
    status: 'online',
    value: 'No Issues'
  },
  {
    id: "pesticide-control",
    title: "Pesticide Control",
    description: "Optimize pesticide application timing and dosage for maximum effectiveness",
    icon: "🛡️",
    color: "from-purple-400 to-purple-600",
    borderColor: "border-purple-500",
    details: "Precision spraying systems and chemical usage optimization",
    status: 'offline',
    value: 'Scheduled'
  },
  {
    id: "fertilizer-control",
    title: "Fertilizer Control",
    description: "Smart fertilizer management based on soil analysis and crop requirements",
    icon: "🧪",
    color: "from-orange-400 to-orange-600",
    borderColor: "border-orange-500",
    details: "Automated nutrient delivery and fertilizer scheduling systems",
    status: 'online',
    value: 'Active'
  },
  {
    id: "environment",
    title: "Environment Conditions",
    description: "Comprehensive environmental monitoring for optimal farming conditions",
    icon: "🌡️",
    color: "from-teal-400 to-teal-600",
    borderColor: "border-teal-500",
    details: "Weather patterns, UV levels, and microclimate monitoring",
    status: 'online',
    value: '24°C'
  },
]

const SmartFarmingDashboard: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<string | null>(null)
  const [activeView, setActiveView] = useState<"grid" | "network">("grid")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'offline': return 'bg-red-500'
      case 'warning': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusBadge = (status: string): string => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100'
      case 'offline': return 'text-red-600 bg-red-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 p-6">
      {/* Header */}
      <div className={`text-center mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <div className="relative">
          <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            IoT-WSN Smart Farming
          </h1>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Revolutionizing agriculture through intelligent sensor networks
        </p>

        {/* Stats Bar */}
        <div className="flex justify-center gap-6 mt-6 mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-white/20">
            <div className="text-2xl font-bold text-green-600">{applications.filter(app => app.status === 'online').length}</div>
            <div className="text-xs text-gray-600">Online</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-white/20">
            <div className="text-2xl font-bold text-yellow-600">{applications.filter(app => app.status === 'warning').length}</div>
            <div className="text-xs text-gray-600">Warning</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-white/20">
            <div className="text-2xl font-bold text-red-600">{applications.filter(app => app.status === 'offline').length}</div>
            <div className="text-xs text-gray-600">Offline</div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-1 shadow-xl border border-white/30">
            <button
              onClick={() => setActiveView("grid")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeView === "grid" 
                  ? "bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg transform scale-105" 
                  : "text-gray-600 hover:text-green-500 hover:bg-white/50"
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setActiveView("network")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeView === "network" 
                  ? "bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg transform scale-105" 
                  : "text-gray-600 hover:text-green-500 hover:bg-white/50"
              }`}
            >
              Network View
            </button>
          </div>
        </div>
      </div>

      {activeView === "grid" ? (
        /* Enhanced Grid Layout */
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((app, index) => (
              <div
                key={app.id}
                className={`group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl cursor-pointer border-2 transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 ${
                  selectedApp === app.id ? app.borderColor + " shadow-2xl scale-105 -translate-y-2" : "border-white/30 hover:border-gray-200"
                } ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => setSelectedApp(selectedApp === app.id ? null : app.id)}
              >
                {/* Status Indicator */}
                <div className={`absolute top-3 right-3 w-3 h-3 rounded-full ${getStatusColor(app.status)} animate-pulse`}></div>
                
                {/* Status Badge */}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(app.status)}`}>
                  {app.status}
                </div>

                <div className="mt-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${app.color} flex items-center justify-center text-2xl mb-4 mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                    {app.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2 text-center group-hover:text-gray-900 transition-colors">
                    {app.title}
                  </h3>
                  
                  {app.value && (
                    <div className="text-center mb-3">
                      <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                        {app.value}
                      </span>
                    </div>
                  )}
                  
                  <p className="text-gray-600 text-sm text-center mb-4 leading-relaxed">
                    {app.description}
                  </p>

                  {selectedApp === app.id && (
                    <div className="border-t border-gray-200 pt-4 mt-4 transition-all duration-300">
                      <p className="text-xs text-gray-500 text-center leading-relaxed bg-gray-50 rounded-lg p-3">
                        {app.details}
                      </p>
                    </div>
                  )}
                </div>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-100/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Enhanced Network Layout */
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Central IoT-WSN Hub */}
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-1000 ${isLoaded ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl border-4 border-white animate-pulse">
                  <div className="text-center text-white">
                    <div className="text-3xl mb-1">🌐</div>
                    <div className="text-sm font-bold">IoT-WSN</div>
                  </div>
                </div>
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-full border-2 border-indigo-300 animate-ping"></div>
                <div className="absolute inset-2 rounded-full border-2 border-purple-300 animate-ping" style={{animationDelay: '1s'}}></div>
              </div>
            </div>

            {/* Applications arranged in circle */}
            <div className="relative w-[600px] h-[600px] mx-auto">
              {applications.map((app, index) => {
                const angle = (index * 360) / applications.length
                const radius = 250
                const x = Math.cos(((angle - 90) * Math.PI) / 180) * radius
                const y = Math.sin(((angle - 90) * Math.PI) / 180) * radius

                return (
                  <div
                    key={app.id}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-700 hover:scale-110 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                    style={{
                      left: `50%`,
                      top: `50%`,
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                      transitionDelay: `${index * 200}ms`
                    }}
                    onClick={() => setSelectedApp(selectedApp === app.id ? null : app.id)}
                  >
                    <div className={`bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl border-2 transition-all hover:shadow-2xl ${
                      selectedApp === app.id ? app.borderColor + " shadow-2xl scale-110" : "border-white/50 hover:border-gray-300"
                    } w-32 relative`}>
                      
                      {/* Status indicator */}
                      <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${getStatusColor(app.status)} border-2 border-white shadow-sm`}></div>
                      
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${app.color} flex items-center justify-center text-lg mb-2 mx-auto shadow-md`}>
                        {app.icon}
                      </div>
                      
                      <h4 className="text-xs font-bold text-gray-800 text-center leading-tight mb-1">
                        {app.title}
                      </h4>
                      
                      {app.value && (
                        <div className="text-center">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded-full font-medium text-gray-600">
                            {app.value}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Enhanced Connection Line */}
                    <svg className="absolute top-1/2 left-1/2 pointer-events-none" style={{ zIndex: -1 }}>
                      <defs>
                        <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" style={{stopColor: '#e5e7eb', stopOpacity: 0.8}} />
                          <stop offset="100%" style={{stopColor: '#9ca3af', stopOpacity: 0.4}} />
                        </linearGradient>
                      </defs>
                      <line 
                        x1="0" 
                        y1="0" 
                        x2={-x} 
                        y2={-y} 
                        stroke={`url(#gradient-${index})`}
                        strokeWidth="3" 
                        strokeDasharray="5,5"
                        className="animate-pulse"
                      />
                    </svg>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Enhanced Selected Application Details */}
          {selectedApp && (
            <div className={`mt-12 bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto border border-white/30 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {(() => {
                const app = applications.find((a) => a.id === selectedApp)!
                return (
                  <div className="text-center">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${app.color} flex items-center justify-center text-3xl mb-6 mx-auto shadow-xl`}>
                      {app.icon}
                    </div>
                    
                    <div className="flex justify-center items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-gray-800">{app.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    
                    {app.value && (
                      <div className="mb-4">
                        <span className="inline-block bg-gray-100 px-4 py-2 rounded-full text-lg font-semibold text-gray-700">
                          Current: {app.value}
                        </span>
                      </div>
                    )}
                    
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">{app.description}</p>
                    <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200">
                      <p className="text-sm text-gray-700 leading-relaxed">{app.details}</p>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      )}

      {/* Enhanced Footer */}
      <div className={`text-center mt-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: '1s'}}>
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto shadow-lg border border-white/30">
          <p className="text-lg font-bold bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent">
            Figure 1: IoT-WSN Applications for Smart Farming
          </p>
          <p className="text-sm mt-2 text-gray-600 leading-relaxed">
            Interactive visualization of modern agricultural technology integration with real-time monitoring capabilities
          </p>
        </div>
      </div>
    </div>
  )
}

export default SmartFarmingDashboard