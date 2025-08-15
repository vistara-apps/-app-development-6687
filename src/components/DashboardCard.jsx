import React from 'react'
import { clsx } from 'clsx'

export function DashboardCard({ 
  title, 
  value, 
  subtitle, 
  trend, 
  icon: Icon, 
  variant = 'default',
  className 
}) {
  return (
    <div className={clsx(
      'bg-surface rounded-lg p-6 shadow-card border border-gray-700',
      variant === 'highlight' && 'border-accent bg-gradient-to-br from-surface to-accent/10',
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={clsx(
              'flex items-center mt-2 text-sm',
              trend.positive ? 'text-accent' : 'text-red-400'
            )}>
              <span className={clsx(
                'inline-block w-0 h-0 mr-1',
                trend.positive ? 'border-l-[4px] border-r-[4px] border-b-[6px] border-transparent border-b-accent' : 'border-l-[4px] border-r-[4px] border-t-[6px] border-transparent border-t-red-400'
              )}></span>
              {trend.value}
            </div>
          )}
        </div>
        {Icon && (
          <div className="flex-shrink-0">
            <Icon className="h-8 w-8 text-primary" />
          </div>
        )}
      </div>
    </div>
  )
}