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
import "./App.css"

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

function App() {
  const [activeView, setActiveView] = useState("dashboard")
  const [animationClass, setAnimationClass] = useState("")

  useEffect(() => {
    setAnimationClass("animate-in")
  }, [])

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}%`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const getBestPerformer = (metric) => {
    return data.reduce((best, current) => (current[metric] > best[metric] ? current : best))
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="main-title">Energy Efficient Schemes Analysis</h1>
        <p className="subtitle">Advanced Performance Comparison Dashboard</p>

        <nav className="nav-tabs">
          <button
            className={activeView === "dashboard" ? "tab active" : "tab"}
            onClick={() => setActiveView("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={activeView === "comparison" ? "tab active" : "tab"}
            onClick={() => setActiveView("comparison")}
          >
            ⚡ Comparison
          </button>
          <button
            className={activeView === "analysis" ? "tab active" : "tab"}
            onClick={() => setActiveView("analysis")}
          >
            📈 Analysis
          </button>
        </nav>
      </header>

      <main className={`main-content ${animationClass}`}>
        {activeView === "dashboard" && (
          <div className="dashboard-grid">
            <div className="metric-cards">
              {data.map((item, index) => (
                <div key={index} className="metric-card" style={{ borderLeft: `4px solid ${item.color}` }}>
                  <div className="card-header">
                    <h3>{item.scheme}</h3>
                    <div className="scheme-icon" style={{ backgroundColor: item.color }}>
                      ⚡
                    </div>
                  </div>
                  <div className="card-metrics">
                    <div className="metric">
                      <span className="metric-label">Throughput</span>
                      <span className="metric-value">{item.throughput}%</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Residual Energy</span>
                      <span className="metric-value">{item.residualEnergy}%</span>
                    </div>
                  </div>
                  <div className="performance-bar">
                    <div
                      className="performance-fill"
                      style={{
                        width: `${(item.throughput + item.residualEnergy) / 2}%`,
                        backgroundColor: item.color,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="chart-container">
              <h3>Throughput Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="scheme" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="throughput" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Residual Energy Efficiency</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="scheme" />
                  <YAxis />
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
        )}

        {activeView === "comparison" && (
          <div className="comparison-view">
            <div className="comparison-header">
              <h2>Performance Matrix Analysis</h2>
              <p>Interactive comparison of all energy efficient schemes</p>
            </div>

            <div className="comparison-grid">
              <div className="chart-container large">
                <h3>Performance Scatter Plot</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="throughput" name="Throughput" unit="%" />
                    <YAxis dataKey="residualEnergy" name="Residual Energy" unit="%" />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<CustomTooltip />} />
                    <Scatter data={data} fill="#8884d8">
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <h3>Radar Performance Map</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="scheme" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="Throughput" dataKey="throughput" stroke="#3498db" fill="#3498db" fillOpacity={0.3} />
                    <Radar
                      name="Residual Energy"
                      dataKey="residualEnergy"
                      stroke="#e74c3c"
                      fill="#e74c3c"
                      fillOpacity={0.3}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="ranking-section">
              <div className="ranking-card">
                <h4>🏆 Best Throughput</h4>
                <div className="winner">
                  <span className="winner-name">{getBestPerformer("throughput").scheme}</span>
                  <span className="winner-score">{getBestPerformer("throughput").throughput}%</span>
                </div>
              </div>
              <div className="ranking-card">
                <h4>🔋 Best Residual Energy</h4>
                <div className="winner">
                  <span className="winner-name">{getBestPerformer("residualEnergy").scheme}</span>
                  <span className="winner-score">{getBestPerformer("residualEnergy").residualEnergy}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === "analysis" && (
          <div className="analysis-view">
            <div className="analysis-header">
              <h2>Executive Summary & Recommendations</h2>
            </div>

            <div className="summary-cards">
              <div className="summary-card highlight">
                <h3>🎯 Key Findings</h3>
                <ul>
                  <li>
                    <strong>DC-ACOP</strong> leads in both throughput (85%) and residual energy (54%)
                  </li>
                  <li>
                    <strong>PBR</strong> shows strong throughput (81%) but lowest residual energy (42%)
                  </li>
                  <li>
                    <strong>CS-JCTR</strong> has the lowest throughput (67%) but moderate residual energy
                  </li>
                  <li>
                    <strong>PEER</strong> maintains balanced performance across both metrics
                  </li>
                </ul>
              </div>

              <div className="summary-card">
                <h3>📊 Statistical Analysis</h3>
                <div className="stats-grid">
                  <div className="stat">
                    <span className="stat-label">Average Throughput</span>
                    <span className="stat-value">
                      {(data.reduce((sum, item) => sum + item.throughput, 0) / data.length).toFixed(1)}%
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Average Residual Energy</span>
                    <span className="stat-value">
                      {(data.reduce((sum, item) => sum + item.residualEnergy, 0) / data.length).toFixed(1)}%
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Performance Gap</span>
                    <span className="stat-value">
                      {(
                        Math.max(...data.map((d) => d.throughput)) - Math.min(...data.map((d) => d.throughput))
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>
              </div>

              <div className="summary-card recommendation">
                <h3>💡 Recommendation</h3>
                <p>
                  <strong>DC-ACOP</strong> is the optimal choice for energy-efficient operations, demonstrating superior
                  performance with 85% throughput and 54% residual energy efficiency. This represents a 4% improvement
                  in throughput and 11% improvement in residual energy compared to the average performance.
                </p>
              </div>
            </div>

            <div className="detailed-comparison">
              <h3>Detailed Performance Breakdown</h3>
              <div className="comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th>Scheme</th>
                      <th>Throughput (%)</th>
                      <th>Residual Energy (%)</th>
                      <th>Combined Score</th>
                      <th>Ranking</th>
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
                        <tr key={item.scheme}>
                          <td>
                            <span className="scheme-badge" style={{ backgroundColor: item.color }}>
                              {item.scheme}
                            </span>
                          </td>
                          <td>{item.throughput}%</td>
                          <td>{item.residualEnergy}%</td>
                          <td>{item.combinedScore.toFixed(1)}%</td>
                          <td>
                            <span className={`rank rank-${index + 1}`}>#{index + 1}</span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
