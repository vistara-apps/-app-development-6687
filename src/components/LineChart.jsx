import React from 'react'
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function LineChart({ data, dataKey = 'value', height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 20%)" />
        <XAxis 
          dataKey="time" 
          stroke="hsl(0, 0%, 70%)"
          fontSize={12}
        />
        <YAxis 
          stroke="hsl(0, 0%, 70%)"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'hsl(220, 20%, 15%)',
            border: '1px solid hsl(220, 20%, 20%)',
            borderRadius: '8px',
            color: 'hsl(0, 0%, 95%)'
          }}
        />
        <Line 
          type="monotone" 
          dataKey={dataKey} 
          stroke="hsl(160, 70%, 45%)" 
          strokeWidth={2}
          dot={false}
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  )
}