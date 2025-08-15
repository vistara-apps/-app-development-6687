import React from 'react'
import { DashboardCard } from '../components/DashboardCard'
import { LineChart } from '../components/LineChart'
import { DataTable } from '../components/DataTable'
import { TrendingUp, TrendingDown, DollarSign, Activity, Bot, AlertTriangle } from 'lucide-react'

// Mock data
const performanceData = [
  { date: '2024-01-01', pnl: 1000 },
  { date: '2024-01-02', pnl: 1250 },
  { date: '2024-01-03', pnl: 1100 },
  { date: '2024-01-04', pnl: 1400 },
  { date: '2024-01-05', pnl: 1600 },
  { date: '2024-01-06', pnl: 1450 },
  { date: '2024-01-07', pnl: 1800 },
]

const recentTrades = [
  { id: 1, bot: 'BTC Scalper', pair: 'BTC/USDT', type: 'Buy', amount: '0.1 BTC', pnl: '+$125', time: '2 min ago' },
  { id: 2, bot: 'ETH Grid Bot', pair: 'ETH/USDT', type: 'Sell', amount: '2.5 ETH', pnl: '+$89', time: '5 min ago' },
  { id: 3, bot: 'DCA Bot', pair: 'ADA/USDT', type: 'Buy', amount: '1000 ADA', pnl: '-$12', time: '12 min ago' },
]

const columns = [
  { key: 'bot', header: 'Bot Name' },
  { key: 'pair', header: 'Pair' },
  { key: 'type', header: 'Type', render: (value) => (
    <span className={`px-2 py-1 rounded text-xs font-medium ${
      value === 'Buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
    }`}>
      {value}
    </span>
  )},
  { key: 'amount', header: 'Amount' },
  { key: 'pnl', header: 'P&L', render: (value) => (
    <span className={value.startsWith('+') ? 'text-accent' : 'text-red-400'}>
      {value}
    </span>
  )},
  { key: 'time', header: 'Time' },
]

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">Monitor your trading bot performance in real-time</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total P&L"
          value="$1,847.50"
          trend={{ positive: true, value: '+12.3%' }}
          icon={DollarSign}
          variant="highlight"
        />
        <DashboardCard
          title="Win Rate"
          value="73.5%"
          trend={{ positive: true, value: '+2.1%' }}
          icon={TrendingUp}
        />
        <DashboardCard
          title="Active Bots"
          value="5"
          subtitle="2 paused"
          icon={Bot}
        />
        <DashboardCard
          title="Max Drawdown"
          value="8.2%"
          trend={{ positive: false, value: '-1.5%' }}
          icon={TrendingDown}
        />
      </div>

      {/* Performance Chart */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">Performance Overview</h2>
        <LineChart
          data={performanceData}
          xKey="date"
          yKey="pnl"
          color="hsl(160, 70%, 45%)"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-text-primary mb-4">Recent Trades</h2>
          <DataTable
            columns={columns}
            data={recentTrades}
            variant="scrollable"
          />
        </div>
        
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-text-primary">Quick Stats</h2>
          <div className="space-y-4">
            <DashboardCard
              title="Today's P&L"
              value="$247.30"
              icon={Activity}
            />
            <DashboardCard
              title="Alerts"
              value="3"
              subtitle="2 new"
              icon={AlertTriangle}
            />
          </div>
        </div>
      </div>
    </div>
  )
}