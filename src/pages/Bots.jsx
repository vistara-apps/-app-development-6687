import React, { useState } from 'react'
import { Plus, Settings, Play, Pause, Trash2 } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import StrategyConfigForm from '../components/StrategyConfigForm'
import { useData } from '../contexts/DataContext'
import { format } from 'date-fns'

export default function Bots() {
  const { bots, addBot, updateBot, deleteBot } = useData()
  const [showAddBot, setShowAddBot] = useState(false)

  const handleAddBot = (formData) => {
    addBot(formData)
    setShowAddBot(false)
  }

  const toggleBotStatus = (botId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active'
    updateBot(botId, { status: newStatus })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Trading Bots</h1>
          <p className="text-text-secondary">Manage and monitor your trading bots</p>
        </div>
        <button
          onClick={() => setShowAddBot(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Bot</span>
        </button>
      </div>

      {showAddBot && (
        <DashboardCard title="Add New Trading Bot">
          <div className="mt-4">
            <StrategyConfigForm onSubmit={handleAddBot} />
            <button
              onClick={() => setShowAddBot(false)}
              className="mt-4 px-4 py-2 text-text-secondary hover:text-text-primary"
            >
              Cancel
            </button>
          </div>
        </DashboardCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {bots.map(bot => (
          <DashboardCard key={bot.id} title={bot.name}>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Exchange</span>
                <span className="text-text-primary capitalize">{bot.exchange}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Strategy</span>
                <span className="text-text-primary">{bot.strategyType}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Status</span>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${bot.status === 'active' ? 'bg-accent' : 'bg-red-400'}`} />
                  <span className="text-text-primary capitalize">{bot.status}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">P&L</span>
                <span className={`font-medium ${bot.pnl > 0 ? 'text-accent' : 'text-red-400'}`}>
                  ${bot.pnl.toFixed(2)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Win Rate</span>
                <span className="text-text-primary">{bot.winRate.toFixed(1)}%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Active Trades</span>
                <span className="text-text-primary">{bot.activeTrades}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Created</span>
                <span className="text-text-primary">{format(bot.createdAt, 'MMM dd, yyyy')}</span>
              </div>
              
              <div className="flex items-center space-x-2 pt-4 border-t border-surface">
                <button
                  onClick={() => toggleBotStatus(bot.id, bot.status)}
                  className={`p-2 rounded-md ${bot.status === 'active' ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'bg-accent/10 text-accent hover:bg-accent/20'}`}
                >
                  {bot.status === 'active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button className="p-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-md">
                  <Settings className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteBot(bot.id)}
                  className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-md"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {bots.length === 0 && !showAddBot && (
        <DashboardCard>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No bots configured</h3>
            <p className="text-text-secondary mb-4">Get started by adding your first trading bot</p>
            <button
              onClick={() => setShowAddBot(true)}
              className="btn-primary"
            >
              Add Your First Bot
            </button>
          </div>
        </DashboardCard>
      )}
    </div>
  )
}