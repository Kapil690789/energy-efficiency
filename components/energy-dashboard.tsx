"use client"

import { useState, useEffect } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  Cell,
} from "recharts"

const data = [
  { scheme: "PEER", throughput: 80.5, residualEnergy: 49, color: "#3498db" },
  { scheme: "PBR", throughput: 81, residualEnergy: 42, color: "#e74c3c" },
  { scheme: "CS-JCTR", throughput: 67, residualEnergy: 45, color: "#2ecc71" },
  { scheme: "DC-ACOP", throughput: 85, residualEnergy: 54, color: "#9b59b6" },
]

const radarData = data.map((item) => ({
  scheme: item.scheme,
  throughput: item.throughput,
  residualEnergy: item.residualEnergy,
}))

const iotApplications = [
  {
    id: 1,
    name: "Air Quality",
    color: "#22c55e",
    icon: "🌬️",
    description: "Monitor air pollution and quality metrics",
    position: { x: 50, y: 15 },
  },
  {
    id: 2,
    name: "Water Level",
    color: "#dc2626",
    icon: "💧",
    description: "Track water levels and irrigation needs",
    position: { x: 80, y: 35 },
  },
  {
    id: 3,
    name: "Disease Detection",
    color: "#0ea5e9",
    icon: "🔬",
    description: "Early detection of crop diseases",
    position: { x: 80, y: 65 },
  },
  {
    id: 4,
    name: "Fertilizer Control",
    color: "#f97316",
    icon: "🌱",
    description: "Optimize fertilizer application",
    position: { x: 50, y: 85 },
  },
  {
    id: 5,
    name: "Pesticide Control",
    color: "#b91c1c",
    icon: "🛡️",
    description: "Smart pesticide management",
    position: { x: 20, y: 65 },
  },
  {
    id: 6,
    name: "Crop Health",
    color: "#7c3aed",
    icon: "🌾",
    description: "Monitor overall crop health status",
    position: { x: 20, y: 35 },
  },
]

export default function EnergyDashboard() {
  const [activeView, setActiveView] = useState("dashboard")
  const [animationClass, setAnimationClass] = useState("")
  const [mounted, setMounted] = useState(false)
  const [hoveredApp, setHoveredApp] = useState<number | null>(null)

  useEffect(() => {
    setAnimationClass("animate-in")
    setMounted(true)
  }, [])

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 text-white p-3 rounded-lg border-none shadow-lg">
          <p className="font-bold mb-1">{`${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}%`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const getBestPerformer = (metric: "throughput" | "residualEnergy") => {
    return data.reduce((best, current) => (current[metric] > best[metric] ? current : best))
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 flex items-center justify-center">
        <div className="text-white text-2xl font-bold">Loading Dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800">
      <div className="min-h-screen bg-white/95 backdrop-blur-sm">
        <header className="bg-gradient-to-r from-slate-800 to-blue-600 text-white p-8 text-center shadow-xl">
          <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">Smart Energy & IoT Analytics Platform</h1>
          <p className="text-xl opacity-90 mb-8">Advanced Performance Analysis & Smart Farming Solutions</p>

          <nav className="flex justify-center gap-4 flex-wrap">
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm ${
                activeView === "dashboard"
                  ? "bg-white text-slate-800 shadow-lg"
                  : "bg-white/20 border-2 border-white/30 hover:bg-white/30 hover:-translate-y-1"
              }`}
              onClick={() => setActiveView("dashboard")}
            >
              📊 Energy Dashboard
            </button>
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm ${
                activeView === "comparison"
                  ? "bg-white text-slate-800 shadow-lg"
                  : "bg-white/20 border-2 border-white/30 hover:bg-white/30 hover:-translate-y-1"
              }`}
              onClick={() => setActiveView("comparison")}
            >
              ⚡ Comparison
            </button>
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm ${
                activeView === "analysis"
                  ? "bg-white text-slate-800 shadow-lg"
                  : "bg-white/20 border-2 border-white/30 hover:bg-white/30 hover:-translate-y-1"
              }`}
              onClick={() => setActiveView("analysis")}
            >
              📈 Analysis
            </button>
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm ${
                activeView === "iot"
                  ? "bg-white text-slate-800 shadow-lg"
                  : "bg-white/20 border-2 border-white/30 hover:bg-white/30 hover:-translate-y-1"
              }`}
              onClick={() => setActiveView("iot")}
            >
              🌾 IoT Smart Farming
            </button>
          </nav>
        </header>

        <main className={`p-8 max-w-7xl mx-auto ${animationClass}`}>
          {activeView === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {data.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-l-4"
                    style={{ borderLeftColor: item.color }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-slate-800">{item.scheme}</h3>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                        style={{ backgroundColor: item.color }}
                      >
                        ⚡
                      </div>
                    </div>
                    <div className="flex justify-between mb-4">
                      <div className="text-center">
                        <span className="block text-sm text-gray-600 mb-1">Throughput</span>
                        <span className="block text-2xl font-bold text-slate-800">{item.throughput}%</span>
                      </div>
                      <div className="text-center">
                        <span className="block text-sm text-gray-600 mb-1">Residual Energy</span>
                        <span className="block text-2xl font-bold text-slate-800">{item.residualEnergy}%</span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${(item.throughput + item.residualEnergy) / 2}%`,
                          backgroundColor: item.color,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Throughput Performance</h3>
                  <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="scheme" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="throughput" radius={[4, 4, 0, 0]}>
                          {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Residual Energy Efficiency</h3>
                  <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="scheme" />
                        <YAxis domain={[0, 60]} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="residualEnergy" radius={[4, 4, 0, 0]}>
                          {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === "comparison" && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Performance Matrix Analysis</h2>
                <p className="text-lg text-gray-600">Interactive comparison of all energy efficient schemes</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Performance Scatter Plot</h3>
                  <div className="w-full h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" dataKey="throughput" name="Throughput" unit="%" domain={[60, 90]} />
                        <YAxis
                          type="number"
                          dataKey="residualEnergy"
                          name="Residual Energy"
                          unit="%"
                          domain={[35, 60]}
                        />
                        <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<CustomTooltip />} />
                        <Scatter name="Energy Schemes" data={data} fill="#8884d8">
                          {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Scatter>
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Radar Performance Map</h3>
                  <div className="w-full h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="scheme" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} />
                        <Radar
                          name="Throughput"
                          dataKey="throughput"
                          stroke="#3498db"
                          fill="#3498db"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                        <Radar
                          name="Residual Energy"
                          dataKey="residualEnergy"
                          stroke="#e74c3c"
                          fill="#e74c3c"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
                  <h4 className="text-xl font-semibold text-slate-800 mb-4">🏆 Best Throughput</h4>
                  <div className="space-y-2">
                    <span className="block text-2xl font-bold text-blue-600">
                      {getBestPerformer("throughput").scheme}
                    </span>
                    <span className="block text-3xl font-extrabold text-red-500">
                      {getBestPerformer("throughput").throughput}%
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
                  <h4 className="text-xl font-semibold text-slate-800 mb-4">🔋 Best Residual Energy</h4>
                  <div className="space-y-2">
                    <span className="block text-2xl font-bold text-blue-600">
                      {getBestPerformer("residualEnergy").scheme}
                    </span>
                    <span className="block text-3xl font-extrabold text-red-500">
                      {getBestPerformer("residualEnergy").residualEnergy}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === "analysis" && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800">Executive Summary & Recommendations</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-blue-500">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">🎯 Key Findings</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">▶</span>
                      <span>
                        <strong>DC-ACOP</strong> leads in both throughput (85%) and residual energy (54%)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">▶</span>
                      <span>
                        <strong>PBR</strong> shows strong throughput (81%) but lowest residual energy (42%)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">▶</span>
                      <span>
                        <strong>CS-JCTR</strong> has the lowest throughput (67%) but moderate residual energy
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">▶</span>
                      <span>
                        <strong>PEER</strong> maintains balanced performance across both metrics
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">📊 Statistical Analysis</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <span className="block text-sm text-gray-600 mb-1">Average Throughput</span>
                      <span className="block text-2xl font-bold text-slate-800">
                        {(data.reduce((sum, item) => sum + item.throughput, 0) / data.length).toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <span className="block text-sm text-gray-600 mb-1">Average Residual Energy</span>
                      <span className="block text-2xl font-bold text-slate-800">
                        {(data.reduce((sum, item) => sum + item.residualEnergy, 0) / data.length).toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <span className="block text-sm text-gray-600 mb-1">Performance Gap</span>
                      <span className="block text-2xl font-bold text-slate-800">
                        {(
                          Math.max(...data.map((d) => d.throughput)) - Math.min(...data.map((d) => d.throughput))
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-green-500">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">💡 Recommendation</h3>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>DC-ACOP</strong> is the optimal choice for energy-efficient operations, demonstrating
                    superior performance with 85% throughput and 54% residual energy efficiency. This represents a 4%
                    improvement in throughput and 11% improvement in residual energy compared to the average
                    performance.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-semibold text-slate-800 mb-6">Detailed Performance Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="p-4 text-left font-semibold text-slate-800 border-b">Scheme</th>
                        <th className="p-4 text-left font-semibold text-slate-800 border-b">Throughput (%)</th>
                        <th className="p-4 text-left font-semibold text-slate-800 border-b">Residual Energy (%)</th>
                        <th className="p-4 text-left font-semibold text-slate-800 border-b">Combined Score</th>
                        <th className="p-4 text-left font-semibold text-slate-800 border-b">Ranking</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data
                        .map((item) => ({
                          ...item,
                          combinedScore: (item.throughput + item.residualEnergy) / 2,
                        }))
                        .sort((a, b) => b.combinedScore - a.combinedScore)
                        .map((item, index) => (
                          <tr key={item.scheme} className="border-b hover:bg-gray-50">
                            <td className="p-4">
                              <span
                                className="inline-block text-white px-3 py-1 rounded-full text-sm font-semibold"
                                style={{ backgroundColor: item.color }}
                              >
                                {item.scheme}
                              </span>
                            </td>
                            <td className="p-4 font-medium">{item.throughput}%</td>
                            <td className="p-4 font-medium">{item.residualEnergy}%</td>
                            <td className="p-4 font-medium">{item.combinedScore.toFixed(1)}%</td>
                            <td className="p-4">
                              <span
                                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white ${
                                  index === 0
                                    ? "bg-yellow-500"
                                    : index === 1
                                      ? "bg-gray-400"
                                      : index === 2
                                        ? "bg-orange-500"
                                        : "bg-red-500"
                                }`}
                              >
                                #{index + 1}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeView === "iot" && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-slate-800 mb-4">IoT-WSN Smart Farming Applications</h2>
                <p className="text-xl text-gray-600 mb-8">Interactive Ecosystem for Modern Agriculture</p>
              </div>

              {/* Main Hexagonal Visualization */}
              <div className="bg-white rounded-3xl p-12 shadow-2xl mb-8">
                <div className="relative w-full h-[600px] flex items-center justify-center">
                  {/* Central IoT-WSN Hub */}
                  <div className="absolute z-10 bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-full w-32 h-32 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🌐</div>
                      <div className="text-sm font-bold">IoT-WSN</div>
                    </div>
                  </div>

                  {/* Hexagonal Applications */}
                  {iotApplications.map((app, index) => (
                    <div
                      key={app.id}
                      className="absolute transform transition-all duration-500 hover:scale-110 cursor-pointer"
                      style={{
                        left: `${app.position.x}%`,
                        top: `${app.position.y}%`,
                        transform: `translate(-50%, -50%) ${hoveredApp === app.id ? "scale(1.15)" : "scale(1)"}`,
                      }}
                      onMouseEnter={() => setHoveredApp(app.id)}
                      onMouseLeave={() => setHoveredApp(null)}
                    >
                      {/* Hexagon Shape */}
                      <div
                        className="relative w-28 h-28 flex items-center justify-center text-white font-bold shadow-xl"
                        style={{
                          backgroundColor: app.color,
                          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                        }}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-1">{app.icon}</div>
                          <div className="text-xs font-semibold leading-tight px-2">{app.name}</div>
                        </div>
                      </div>

                      {/* Connection Line to Center */}
                      <svg
                        className="absolute top-1/2 left-1/2 pointer-events-none"
                        style={{
                          width: "200px",
                          height: "200px",
                          transform: "translate(-50%, -50%)",
                          zIndex: -1,
                        }}
                      >
                        <line
                          x1="100"
                          y1="100"
                          x2={100 + (app.position.x - 50) * 0.8}
                          y2={100 + (app.position.y - 50) * 0.8}
                          stroke={app.color}
                          strokeWidth="3"
                          strokeDasharray="5,5"
                          opacity="0.6"
                        />
                      </svg>

                      {/* Hover Tooltip */}
                      {hoveredApp === app.id && (
                        <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 bg-black/90 text-white p-3 rounded-lg shadow-xl z-20 w-48">
                          <div className="text-sm font-semibold mb-1">{app.name}</div>
                          <div className="text-xs opacity-90">{app.description}</div>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Environment Conditions Labels */}
                  <div className="absolute top-4 right-8 bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    🌍 Environment Conditions
                  </div>
                  <div className="absolute bottom-4 left-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    🌱 Soil Attributes
                  </div>
                </div>
              </div>

              {/* Application Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {iotApplications.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-l-4"
                    style={{ borderLeftColor: app.color }}
                  >
                    <div className="flex items-center mb-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mr-4"
                        style={{ backgroundColor: app.color }}
                      >
                        {app.icon}
                      </div>
                      <h3 className="text-lg font-bold text-slate-800">{app.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{app.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Status: Active</span>
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Integration Benefits */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 border border-green-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">🚀 Smart Farming Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">📈</div>
                    <div className="font-semibold text-slate-800">Increased Yield</div>
                    <div className="text-sm text-gray-600">Up to 30% improvement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">💧</div>
                    <div className="font-semibold text-slate-800">Water Savings</div>
                    <div className="text-sm text-gray-600">40% reduction in usage</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🌱</div>
                    <div className="font-semibold text-slate-800">Reduced Chemicals</div>
                    <div className="text-sm text-gray-600">25% less pesticides</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">⚡</div>
                    <div className="font-semibold text-slate-800">Energy Efficient</div>
                    <div className="text-sm text-gray-600">50% power savings</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <style jsx>{`
        .animate-in {
          animation: slideIn 0.6s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
