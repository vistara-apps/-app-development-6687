import React from 'react'
import { Crown, Shield, Bell, Key } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import AlertNotification from '../components/AlertNotification'
import { useAuth } from '../contexts/AuthContext'

export default function Settings() {
  const { user, upgradeSubscription } = useAuth()

  const handleUpgrade = (tier) => {
    // In a real app, this would integrate with Stripe
    upgradeSubscription(tier)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your account and subscription</p>
      </div>

      {/* Subscription Status */}
      <DashboardCard title="Subscription Plan">
        <div className="mt-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium text-text-primary capitalize">{user.subscriptionTier} Plan</h3>
              <p className="text-text-secondary text-sm">
                {user.subscriptionTier === 'free' && 'Limited to 1 bot and basic analytics'}
                {user.subscriptionTier === 'pro' && 'Unlimited bots with advanced analytics'}
                {user.subscriptionTier === 'premium' && 'All features with priority support'}
              </p>
            </div>
            <Crown className={`h-6 w-6 ${user.subscriptionTier === 'free' ? 'text-text-secondary' : 'text-accent'}`} />
          </div>

          {user.subscriptionTier === 'free' && (
            <div className="space-y-3">
              <AlertNotification
                variant="info"
                title="Upgrade to unlock more features"
                message="Get unlimited bots, advanced analytics, and backtesting capabilities."
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-primary/20 rounded-md">
                  <h4 className="font-medium text-text-primary">Pro Plan</h4>
                  <p className="text-2xl font-bold text-primary">$29<span className="text-sm">/month</span></p>
                  <ul className="text-sm text-text-secondary mt-2 space-y-1">
                    <li>• Unlimited bots</li>
                    <li>• Advanced analytics</li>
                    <li>• Backtesting</li>
                    <li>• Email support</li>
                  </ul>
                  <button 
                    onClick={() => handleUpgrade('pro')}
                    className="btn-primary w-full mt-3"
                  >
                    Upgrade to Pro
                  </button>
                </div>

                <div className="p-4 border border-accent/20 rounded-md">
                  <h4 className="font-medium text-text-primary">Premium Plan</h4>
                  <p className="text-2xl font-bold text-accent">$99<span className="text-sm">/month</span></p>
                  <ul className="text-sm text-text-secondary mt-2 space-y-1">
                    <li>• Everything in Pro</li>
                    <li>• AI-powered insights</li>
                    <li>• Priority support</li>
                    <li>• Custom indicators</li>
                  </ul>
                  <button 
                    onClick={() => handleUpgrade('premium')}
                    className="btn-accent w-full mt-3"
                  >
                    Upgrade to Premium
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardCard>

      {/* Account Settings */}
      <DashboardCard title="Account Settings">
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-surface">
            <div className="flex items-center space-x-3">
              <Key className="h-5 w-5 text-text-secondary" />
              <div>
                <h4 className="font-medium text-text-primary">API Keys</h4>
                <p className="text-sm text-text-secondary">Manage exchange API keys</p>
              </div>
            </div>
            <button className="btn-primary">Manage</button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-surface">
            <div className="flex items-center space-x-3">
              <Bell className="h-5 w-5 text-text-secondary" />
              <div>
                <h4 className="font-medium text-text-primary">Notifications</h4>
                <p className="text-sm text-text-secondary">Configure alert preferences</p>
              </div>
            </div>
            <button className="btn-primary">Configure</button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div className="flex items-center space-x-3">
              <Shield className="h-5 w-5 text-text-secondary" />
              <div>
                <h4 className="font-medium text-text-primary">Security</h4>
                <p className="text-sm text-text-secondary">Two-factor authentication</p>
              </div>
            </div>
            <button className="btn-primary">Enable 2FA</button>
          </div>
        </div>
      </DashboardCard>

      {/* Usage Statistics */}
      <DashboardCard title="Usage Statistics">
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-bg rounded-md">
            <div className="text-2xl font-bold text-primary">1</div>
            <div className="text-sm text-text-secondary">Active Bots</div>
          </div>
          <div className="text-center p-4 bg-bg rounded-md">
            <div className="text-2xl font-bold text-accent">147</div>
            <div className="text-sm text-text-secondary">Total Trades</div>
          </div>
          <div className="text-center p-4 bg-bg rounded-md">
            <div className="text-2xl font-bold text-text-primary">30</div>
            <div className="text-sm text-text-secondary">Days Active</div>
          </div>
          <div className="text-center p-4 bg-bg rounded-md">
            <div className="text-2xl font-bold text-text-primary">
              {user.subscriptionTier === 'free' ? '1/1' : '∞'}
            </div>
            <div className="text-sm text-text-secondary">Bot Limit</div>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}