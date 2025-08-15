import React from 'react'
import { useForm } from 'react-hook-form'

export default function StrategyConfigForm({ onSubmit, initialData = {} }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Strategy Name
        </label>
        <input
          {...register('name', { required: 'Strategy name is required' })}
          className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="My Trading Strategy"
        />
        {errors.name && (
          <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Exchange
        </label>
        <select
          {...register('exchange', { required: 'Exchange is required' })}
          className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select Exchange</option>
          <option value="binance">Binance</option>
          <option value="coinbase">Coinbase Pro</option>
          <option value="kraken">Kraken</option>
          <option value="bybit">Bybit</option>
        </select>
        {errors.exchange && (
          <p className="text-red-400 text-sm mt-1">{errors.exchange.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Stop Loss (%)
          </label>
          <input
            type="number"
            step="0.1"
            {...register('stopLoss', { 
              required: 'Stop loss is required',
              min: { value: 0.1, message: 'Minimum 0.1%' },
              max: { value: 20, message: 'Maximum 20%' }
            })}
            className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="2.0"
          />
          {errors.stopLoss && (
            <p className="text-red-400 text-sm mt-1">{errors.stopLoss.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Take Profit (%)
          </label>
          <input
            type="number"
            step="0.1"
            {...register('takeProfit', { 
              required: 'Take profit is required',
              min: { value: 0.1, message: 'Minimum 0.1%' },
              max: { value: 50, message: 'Maximum 50%' }
            })}
            className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="5.0"
          />
          {errors.takeProfit && (
            <p className="text-red-400 text-sm mt-1">{errors.takeProfit.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Position Size (%)
        </label>
        <input
          type="number"
          step="0.1"
          {...register('positionSize', { 
            required: 'Position size is required',
            min: { value: 0.1, message: 'Minimum 0.1%' },
            max: { value: 100, message: 'Maximum 100%' }
          })}
          className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="10.0"
        />
        {errors.positionSize && (
          <p className="text-red-400 text-sm mt-1">{errors.positionSize.message}</p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full">
        Save Strategy
      </button>
    </form>
  )
}