import React, { useState } from 'react'
import { AlertNotification } from '../components/AlertNotification'
import { DataTable } from '../components/DataTable'
import { Bell, Plus, Settings } from 'lucide-react'

// Mock data
const alerts = [
  {
    id: 1,
    type: 'Performance',
    message: 'BTC Scalper has exceeded 5% drawdown limit',
    severity: 'warning',
    bot: 'BTC Scalper',
    time: '2 minutes ago',
    status: 'Active'
  },
  {
    id: 2,
    type: 'Security',
    message: 'Unusual trading activity detected on ETH Grid Bot',
    severity: 'error',
    bot: 'ETH Grid Bot',
    time: '15 minutes ago',
    status: 'Resolved'
  },
  {
    id: 3,
    type: 'Uptime',
    message: 'DCA Bot has been offline for 10 minutes',
    severity: 'error',
    bot: 'DCA Bot',
    time: '1 hour ago',
    status: 'Active'
  },
  {
    id: 4,
    type: 'Performance',
    message: 'BTC Scalper achieved new profit milestone: $1000',
    severity: 'info',
    bot: 'BTC Scalper',
    time: '3 hours ago',
    status: 'Acknowledged'
  },
]

const columns = [
  {
    key: 'type',
    header: 'Type',
    render: (value) => (
      <span className="px-2 py-1 rounded text-xs font-medium bg-primary/20 text-primary">
        {value}
      </span>
    )
  },
  { key: 'message', header: 'Message' },
  { key: 'bot', header: 'Bot' },
  {
    key: 'severity',
    header: 'Severity',
    render: (value) => {
      const colors = {
        info: 'bg-blue-500/20 text-blue-400',
        warning: 'bg-yellow-500/20 text-yellow-400',
        error: 'bg-red-500/20 text-red-400',
      }
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${colors[value]}`}>
          {value}
        </span>
      )
    }
  },
  {
    key: 'status',
    header: 'Status',
    render: (value) => {
      const colors = {
        Active: 'bg-red-500/20 text-red-400',
        Resolved: 'bg-green-500/20 text-green-400',
        Acknowledged: 'bg-blue-500/20 text-blue-400',
      }
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${colors[value]}`}>
          {value}
        </span>
      )
    }
  },
  { key: 'time', header: 'Time' },
  {
    key: 'actions',
    header: 'Actions',
    render: (_, alert) => (
      <div className="flex space-x-2">
        {alert.status === 'Active' && (
          <button className="text-xs px-2 py-1 bg-primary text-white rounded hover:bg-primary/90 transition-colors">
            Acknowledge
          </button>
        )}
      </div>
    )
  },
]

export function Alerts() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [activeAlerts, setActiveAlerts] = useState(alerts.filter(alert => alert.status === 'Active'))

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Alerts & Notifications</h1>
          <p className="text-text-secondary mt-2">Monitor security and performance alerts</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Alert
          </button>
          <button className="flex items-center px-4 py-2 border border-gray-600 text-text-primary rounded-lg hover:bg-surface transition-colors">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">Active Alerts</h2>
          {activeAlerts.map((alert) => (
            <AlertNotification
              key={alert.id}
              variant={alert.severity}
              title={`${alert.type} Alert - ${alert.bot}`}
              message={alert.message}
            />
          ))}
        </div>
      )}

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
          <div className="flex items-center">
            <Bell className="h-8 w-8 text-red-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Active Alerts</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(a => a.status === 'Active').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
          <div className="flex items-center">
            <Bell className="h-8 w-8 text-yellow-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Today's Alerts</p>
              <p className="text-2xl font-bold text-text-primary">7</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
          <div className="flex items-center">
            <Bell className="h-8 w-8 text-green-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Resolved</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(a => a.status === 'Resolved').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
          <div className="flex items-center">
            <Bell className="h-8 w-8 text-blue-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Acknowledged</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(a => a.status === 'Acknowledged').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* All Alerts Table */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-4">All Alerts</h2>
        <DataTable
          columns={columns}
          data={alerts}
          variant="scrollable"
        />
      </div>

      {/* Add Alert Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md shadow-modal border border-gray-700">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Create Alert Rule</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Alert Type
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Performance</option>
                  <option>Security</option>
                  <option>Uptime</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Bot
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>All Bots</option>
                  <option>BTC Scalper</option>
                  <option>ETH Grid Bot</option>
                  <option>DCA Bot</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Condition
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Drawdown exceeds %</option>
                  <option>Profit exceeds $</option>
                  <option>Bot goes offline</option>
                  <option>Unusual activity detected</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Threshold
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter threshold value"
                />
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
                Create Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}