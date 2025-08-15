import React, { useState } from 'react'
import { DashboardCard } from '../components/DashboardCard'
import { DataTable } from '../components/DataTable'
import { Bot, Plus, Play, Pause, Settings } from 'lucide-react'

// Mock data
const bots = [
  { 
    id: 1, 
    name: 'BTC Scalper', 
    exchange: 'Binance', 
    strategy: 'Scalping', 
    status: 'Active',
    pnl: '+$1,247.30',
    trades: 156,
    winRate: '74.2%',
    uptime: '99.8%'
  },
  { 
    id: 2, 
    name: 'ETH Grid Bot', 
    exchange: 'Coinbase Pro', 
    strategy: 'Grid Trading', 
    status: 'Active',
    pnl: '+$892.15',
    trades: 89,
    winRate: '71.9%',
    uptime: '98.5%'
  },
  { 
    id: 3, 
    name: 'DCA Bot', 
    exchange: 'Kraken', 
    strategy: 'DCA', 
    status: 'Paused',
    pnl: '-$45.20',
    trades: 23,
    winRate: '65.2%',
    uptime: '95.1%'
  },
]

const columns = [
  { key: 'name', header: 'Bot Name' },
  { key: 'exchange', header: 'Exchange' },
  { key: 'strategy', header: 'Strategy' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => (
      <span className={`px-2 py-1 rounded text-xs font-medium ${
        value === 'Active' 
          ? 'bg-green-500/20 text-green-400' 
          : 'bg-yellow-500/20 text-yellow-400'
      }`}>
        {value}
      </span>
    )
  },
  { 
    key: 'pnl', 
    header: 'P&L',
    render: (value) => (
      <span className={value.startsWith('+') ? 'text-accent' : 'text-red-400'}>
        {value}
      </span>
    )
  },
  { key: 'trades', header: 'Trades' },
  { key: 'winRate', header: 'Win Rate' },
  { key: 'uptime', header: 'Uptime' },
  {
    key: 'actions',
    header: 'Actions',
    render: (_, bot) => (
      <div className="flex space-x-2">
        <button className="p-1 hover:bg-bg rounded transition-colors">
          {bot.status === 'Active' ? (
            <Pause className="h-4 w-4 text-yellow-400" />
          ) : (
            <Play className="h-4 w-4 text-green-400" />
          )}
        </button>
        <button className="p-1 hover:bg-bg rounded transition-colors">
          <Settings className="h-4 w-4 text-text-secondary" />
        </button>
      </div>
    )
  },
]

export function Bots() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Trading Bots</h1>
          <p className="text-text-secondary mt-2">Manage and monitor your trading bots</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Bot
        </button>
      </div>

      {/* Bot Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Bots"
          value="3"
          subtitle="2 active, 1 paused"
          icon={Bot}
        />
        <DashboardCard
          title="Combined P&L"
          value="$2,094.25"
          trend={{ positive: true, value: '+15.2%' }}
        />
        <DashboardCard
          title="Average Uptime"
          value="97.8%"
          trend={{ positive: true, value: '+0.5%' }}
        />
      </div>

      {/* Bots Table */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-4">Your Bots</h2>
        <DataTable
          columns={columns}
          data={bots}
          variant="scrollable"
        />
      </div>

      {/* Add Bot Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md shadow-modal border border-gray-700">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Add New Bot</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Bot Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter bot name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Exchange
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Select Exchange</option>
                  <option>Binance</option>
                  <option>Coinbase Pro</option>
                  <option>Kraken</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Strategy Type
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Select Strategy</option>
                  <option>Scalping</option>
                  <option>Grid Trading</option>
                  <option>DCA</option>
                  <option>Mean Reversion</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Add Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}