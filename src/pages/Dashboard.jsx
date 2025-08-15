import React from 'react'
import { TrendingUp, TrendingDown, Activity, Bot, DollarSign, Percent } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import LineChart from '../components/LineChart'
import DataTable from '../components/DataTable'
import AlertNotification from '../components/AlertNotification'
import { useData } from '../contexts/DataContext'
import { format } from 'date-fns'

export default function Dashboard() {
  const { analytics, priceData, recentTrades, bots } = useData()

  const tradeColumns = [
    {
      header: 'Symbol',
      accessor: 'symbol'
    },
    {
      header: 'Side',
      cell: (trade) => (
        <span className={trade.side === 'buy' ? 'text-accent' : 'text-red-400'}>
          {trade.side.toUpperCase()}
        </span>
      )
    },
    {
      header: 'Amount',
      accessor: 'amount'
    },
    {
      header: 'Price',
      cell: (trade) => `$${trade.price.toLocaleString()}`
    },
    {
      header: 'Time',
      cell: (trade) => format(trade.timestamp, 'HH:mm')
    },
    {
      header: 'P&L',
      cell: (trade) => (
        <span className={trade.pnl > 0 ? 'text-accent' : 'text-red-400'}>
          ${trade.pnl.toFixed(2)}
        </span>
      )
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Alerts */}
      <div className="space-y-3">
        <AlertNotification
          variant="info"
          title="Bot Performance Update"
          message="Your main trading bot achieved a 5.2% return in the last 24 hours."
        />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total P&L"
          value={`$${analytics.totalPnl.toFixed(2)}`}
          change={analytics.todayPnl > 0 ? `+$${analytics.todayPnl.toFixed(2)}` : `-$${Math.abs(analytics.todayPnl).toFixed(2)}`}
          icon={DollarSign}
          variant="highlight"
        />
        
        <DashboardCard
          title="Win Rate"
          value={`${analytics.winRate.toFixed(1)}%`}
          change="+2.3%"
          icon={Percent}
        />
        
        <DashboardCard
          title="Active Bots"
          value={analytics.activeBots.toString()}
          icon={Bot}
        />
        
        <DashboardCard
          title="Uptime"
          value={`${analytics.uptime.toFixed(1)}%`}
          change="+0.1%"
          icon={Activity}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Portfolio Performance">
          <div className="mt-4">
            <LineChart data={priceData} dataKey="pnl" height={250} />
          </div>
        </DashboardCard>
        
        <DashboardCard title="Bot Status Overview">
          <div className="mt-4 space-y-4">
            {bots.map(bot => (
              <div key={bot.id} className="flex items-center justify-between p-3 bg-bg rounded-md">
                <div>
                  <h4 className="font-medium text-text-primary">{bot.name}</h4>
                  <p className="text-sm text-text-secondary">{bot.exchange}</p>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${bot.pnl > 0 ? 'text-accent' : 'text-red-400'}`}>
                    ${bot.pnl.toFixed(2)}
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${bot.status === 'active' ? 'bg-accent' : 'bg-red-400'}`} />
                    <span className="text-xs text-text-secondary">{bot.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Recent Trades */}
      <DashboardCard title="Recent Trades">
        <div className="mt-4">
          <DataTable columns={tradeColumns} data={recentTrades} />
        </div>
      </DashboardCard>
    </div>
  )
}