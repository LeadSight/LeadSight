import React, { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const CampaignChartSales = ({ data }) => {
  const [viewMode, setViewMode] = useState('weekly')

  if (!data) return null

  const chartData = viewMode === 'weekly' ? data.weekly || [] : data.monthly || []

  if (chartData.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-400">
        <p>No campaign data available</p>
      </div>
    )
  }

  const formattedData = chartData.map((item) => ({
    name: item.day || item.month,
    campaigns: item.count || 0,
  }))

  const isWeekly = viewMode === 'weekly'

  return (
    <div className="w-full flex flex-col">
      {/* Chart Container - langsung pakai ResponsiveContainer tanpa wrapper berlebih */}
      <div className="w-full" style={{ height: '280px' }}>
        <ResponsiveContainer width="100%" height="100%">
          {isWeekly ? (
            <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF" 
                style={{ fontSize: '11px' }} 
                axisLine={false}
                tickLine={false}
                interval={0}
              />
              <YAxis 
                stroke="#9CA3AF" 
                style={{ fontSize: '11px' }} 
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151', 
                  borderRadius: '8px', 
                  color: '#fff' 
                }} 
                labelStyle={{ color: '#fff' }} 
              />
              <Line 
                type="monotone" 
                dataKey="campaigns" 
                stroke="#ec4899" 
                dot={false}
                strokeWidth={2} 
                name="Campaigns"
              />
            </LineChart>
          ) : (
            <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF" 
                style={{ fontSize: '11px' }} 
                axisLine={false}
                tickLine={false}
                interval={0}
              />
              <YAxis 
                stroke="#9CA3AF" 
                style={{ fontSize: '11px' }} 
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151', 
                  borderRadius: '8px', 
                  color: '#fff' 
                }} 
                labelStyle={{ color: '#fff' }} 
              />
              <Line 
                type="monotone"
                dataKey="campaigns"
                stroke="#a855f7"
                dot={false}
                strokeWidth={2}
                name="Campaigns"
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend - fixed position below chart */}
      <div className="flex items-center justify-center gap-8 py-6">
        <button
          onClick={() => setViewMode('weekly')}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
        >
          <div className={`w-3 h-3 rounded-sm ${isWeekly ? 'bg-pink-500' : 'bg-gray-600'}`}></div>
          <span className={`text-sm ${isWeekly ? 'text-gray-300' : 'text-gray-500'}`}>Weekly</span>
        </button>
        <button
          onClick={() => setViewMode('monthly')}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
        >
          <div className={`w-3 h-3 rounded-sm ${!isWeekly ? 'bg-purple-500' : 'bg-gray-600'}`}></div>
          <span className={`text-sm ${!isWeekly ? 'text-gray-300' : 'text-gray-500'}`}>Monthly</span>
        </button>
      </div>
    </div>
  )
}

export default CampaignChartSales
export { CampaignChartSales }