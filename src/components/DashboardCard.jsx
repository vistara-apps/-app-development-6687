import React from 'react'
import { clsx } from 'clsx'

export default function DashboardCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  variant = 'default',
  children 
}) {
  return (
    <div className={clsx(
      'card',
      variant === 'highlight' && 'border border-accent/20'
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-text-secondary text-sm">{title}</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">{value}</p>
          {change && (
            <p className={clsx(
              'text-sm mt-1',
              change.startsWith('+') ? 'text-accent' : 'text-red-400'
            )}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        )}
      </div>
      {children}
    </div>
  )
}