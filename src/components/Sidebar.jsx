import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Bot, TrendingUp, Settings, Activity } from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Bots', href: '/bots', icon: Bot },
  { name: 'Backtesting', href: '/backtesting', icon: TrendingUp },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-surface/50 backdrop-blur-sm border-r border-surface">
      <div className="flex flex-col h-screen">
        <div className="px-6 py-8">
          <div className="flex items-center space-x-2">
            <Activity className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-text-primary">BotInsight</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-surface">
          <div className="text-xs text-text-secondary">
            <p>Free Plan</p>
            <p className="mt-1">1/1 bots connected</p>
            <button className="btn-accent w-full mt-2 text-sm">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}