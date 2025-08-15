import React, { useState } from 'react'
import { DashboardCard } from '../components/DashboardCard'
import { AlertNotification } from '../components/AlertNotification'
import { User, Shield, CreditCard, Bell, Key } from 'lucide-react'

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    performance: true,
    security: true,
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'api', name: 'API Keys', icon: Key },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-3" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary">Profile Settings</h2>
              <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        defaultValue="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        defaultValue="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                      defaultValue="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Timezone
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC+0 (Greenwich Mean Time)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary">Security Settings</h2>
              <div className="space-y-4">
                <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                  <h3 className="text-lg font-medium text-text-primary mb-4">Change Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>

                <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                  <h3 className="text-lg font-medium text-text-primary mb-4">Two-Factor Authentication</h3>
                  <p className="text-text-secondary mb-4">Add an extra layer of security to your account</p>
                  <button className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary">Billing & Subscription</h2>
              
              {/* Current Plan */}
              <DashboardCard
                title="Current Plan"
                value="Free Tier"
                subtitle="1 bot, basic analytics"
                variant="highlight"
              />

              {/* Available Plans */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Free</h3>
                  <p className="text-3xl font-bold text-text-primary mb-4">$0<span className="text-base font-normal text-text-secondary">/month</span></p>
                  <ul className="space-y-2 text-sm text-text-secondary mb-6">
                    <li>• 1 trading bot</li>
                    <li>• Basic analytics</li>
                    <li>• Email support</li>
                  </ul>
                  <button className="w-full px-4 py-2 border border-gray-600 text-text-secondary rounded-lg cursor-not-allowed">
                    Current Plan
                  </button>
                </div>

                <div className="bg-surface rounded-lg p-6 shadow-card border border-primary">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Pro</h3>
                  <p className="text-3xl font-bold text-text-primary mb-4">$29<span className="text-base font-normal text-text-secondary">/month</span></p>
                  <ul className="space-y-2 text-sm text-text-secondary mb-6">
                    <li>• Unlimited bots</li>
                    <li>• Advanced analytics</li>
                    <li>• Backtesting</li>
                    <li>• Priority support</li>
                  </ul>
                  <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Upgrade
                  </button>
                </div>

                <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Premium</h3>
                  <p className="text-3xl font-bold text-text-primary mb-4">$99<span className="text-base font-normal text-text-secondary">/month</span></p>
                  <ul className="space-y-2 text-sm text-text-secondary mb-6">
                    <li>• All Pro features</li>
                    <li>• AI insights</li>
                    <li>• Custom strategies</li>
                    <li>• Dedicated support</li>
                  </ul>
                  <button className="w-full px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
                    Upgrade
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary">Notification Preferences</h2>
              <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-text-primary">Email Notifications</h3>
                      <p className="text-sm text-text-secondary">Receive alerts via email</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, email: !prev.email }))}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications.email ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.email ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-text-primary">Push Notifications</h3>
                      <p className="text-sm text-text-secondary">Receive alerts in your browser</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, push: !prev.push }))}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications.push ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.push ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-text-primary">Performance Alerts</h3>
                      <p className="text-sm text-text-secondary">Alerts for P&L changes and milestones</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, performance: !prev.performance }))}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications.performance ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.performance ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-text-primary">Security Alerts</h3>
                      <p className="text-sm text-text-secondary">Important security notifications</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, security: !prev.security }))}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications.security ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.security ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary">API Keys</h2>
              <AlertNotification
                variant="info"
                message="API keys are encrypted and stored securely. Never share your API keys with anyone."
              />
              <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                <h3 className="text-lg font-medium text-text-primary mb-4">Exchange API Keys</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-600 rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Binance API</h4>
                      <p className="text-sm text-text-secondary">Connected • Read-only permissions</p>
                    </div>
                    <button className="px-3 py-1 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors">
                      Revoke
                    </button>
                  </div>
                  <button className="w-full p-4 border-2 border-dashed border-gray-600 rounded-lg text-text-secondary hover:border-primary hover:text-primary transition-colors">
                    + Add Exchange API Key
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}