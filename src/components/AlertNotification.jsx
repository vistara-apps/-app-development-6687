import React from 'react'
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react'
import { clsx } from 'clsx'

const icons = {
  info: Info,
  warning: AlertCircle,
  error: AlertCircle,
  success: CheckCircle
}

const styles = {
  info: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
  warning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
  error: 'bg-red-500/10 border-red-500/20 text-red-400',
  success: 'bg-accent/10 border-accent/20 text-accent'
}

export default function AlertNotification({ 
  variant = 'info', 
  title, 
  message, 
  onClose 
}) {
  const Icon = icons[variant]

  return (
    <div className={clsx(
      'rounded-lg border p-4 flex items-start space-x-3',
      styles[variant]
    )}>
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1">
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm mt-1 opacity-90">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="flex-shrink-0">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}