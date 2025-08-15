import React from 'react'
import { clsx } from 'clsx'
import { Info, AlertTriangle, X } from 'lucide-react'

export function AlertNotification({ 
  variant = 'info', 
  title, 
  message, 
  onClose,
  className 
}) {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    error: AlertTriangle,
  }

  const colors = {
    info: 'border-blue-500 bg-blue-500/10 text-blue-400',
    warning: 'border-yellow-500 bg-yellow-500/10 text-yellow-400',
    error: 'border-red-500 bg-red-500/10 text-red-400',
  }

  const Icon = icons[variant]

  return (
    <div className={clsx(
      'rounded-lg border p-4',
      colors[variant],
      className
    )}>
      <div className="flex items-start">
        <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div className="ml-3 flex-1">
          {title && (
            <h3 className="text-sm font-medium">{title}</h3>
          )}
          <p className="text-sm mt-1">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 hover:bg-current hover:bg-opacity-10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}