import React from 'react'
import { Bell, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-surface/30 backdrop-blur-sm border-b border-surface px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Monitor your trading bot performance</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-text-secondary hover:text-text-primary">
            <Bell className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-text-primary">trader@example.com</span>
          </div>
        </div>
      </div>
    </header>
  )
}