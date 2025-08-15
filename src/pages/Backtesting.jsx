import React, { useState } from 'react'
import { Play, BarChart3, Calendar } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import LineChart from '../components/LineChart'
import { useData } from '../contexts/DataContext'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'

export default function Backtesting() {
  const { bots, backtestResults, runBacktest } = useData()
  const [isRunning, setIsRunning] = useState(false)
  const { register, handleSubmit, reset } = useForm()

  const handleRunBacktest = async (formData) => {
    setIsRunning(true)
    try {
      await runBacktest(formData)
      reset()
    } finally {
      setIsRunning(false)
    }
  }

  // Generate mock historical data for chart
  const generateHistoricalData = (result) => {
    const data = []
    const days = 30
    const startValue = 10000
    const totalReturn = result?.performanceMetrics?.totalReturn || 0
    
    for (let i = 0; i < days; i++) {
      const progress = i / (days - 1)
      const randomness = (Math.random() - 0.5) * 200
      const value = startValue + (startValue * totalReturn / 100 * progress) + randomness
      
      data.push({
        time: format(new Date(Date.now() - (days - 1 - i) * 24 * 60 * 60 * 1000), 'MMM dd'),
        value: value
      })
    }
    return data
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Backtesting</h1>
        <p className="text-text-secondary">Test your strategies on historical data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Backtest Configuration */}
        <DashboardCard title="Run New Backtest">
          <form onSubmit={handleSubmit(handleRunBacktest)} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select Bot
              </label>
              <select
                {...register('botId', { required: true })}
                className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Choose a bot</option>
                {bots.map(bot => (
                  <option key={bot.id} value={bot.id}>{bot.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  {...register('startDate', { required: true })}
                  className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  {...register('endDate', { required: true })}
                  className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Initial Capital ($)
              </label>
              <input
                type="number"
                {...register('initialCapital', { required: true })}
                className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="10000"
              />
            </div>

            <button
              type="submit"
              disabled={isRunning}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>{isRunning ? 'Running...' : 'Run Backtest'}</span>
            </button>
          </form>
        </DashboardCard>

        {/* Quick Stats */}
        <DashboardCard title="Backtest Statistics">
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-bg rounded-md">
                <div className="text-2xl font-bold text-accent">{backtestResults.length}</div>
                <div className="text-sm text-text-secondary">Total Tests</div>
              </div>
              <div className="text-center p-4 bg-bg rounded-md">
                <div className="text-2xl font-bold text-primary">
                  {backtestResults.length > 0 
                    ? `${(backtestResults.reduce((sum, r) => sum + r.performanceMetrics.totalReturn, 0) / backtestResults.length).toFixed(1)}%`
                    : '0%'
                  }
                </div>
                <div className="text-sm text-text-secondary">Avg Return</div>
              </div>
            </div>
            
            {backtestResults.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-text-primary">Best Performing Test</h4>
                {(() => {
                  const best = backtestResults.reduce((best, current) => 
                    current.performanceMetrics.totalReturn > best.performanceMetrics.totalReturn ? current : best
                  )
                  return (
                    <div className="p-3 bg-bg rounded-md">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Return</span>
                        <span className="text-accent font-medium">{best.performanceMetrics.totalReturn.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Sharpe Ratio</span>
                        <span className="text-text-primary">{best.performanceMetrics.sharpeRatio.toFixed(2)}</span>
                      </div>
                    </div>
                  )
                })()}
              </div>
            )}
          </div>
        </DashboardCard>
      </div>

      {/* Results */}
      {backtestResults.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">Recent Results</h2>
          
          {backtestResults.slice(0, 3).map(result => (
            <DashboardCard key={result.id} title={`Backtest - ${format(result.createdAt, 'MMM dd, HH:mm')}`}>
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-text-secondary text-sm">Total Return</span>
                      <div className={`text-lg font-semibold ${result.performanceMetrics.totalReturn > 0 ? 'text-accent' : 'text-red-400'}`}>
                        {result.performanceMetrics.totalReturn.toFixed(2)}%
                      </div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-sm">Sharpe Ratio</span>
                      <div className="text-lg font-semibold text-text-primary">
                        {result.performanceMetrics.sharpeRatio.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-sm">Max Drawdown</span>
                      <div className="text-lg font-semibold text-red-400">
                        -{result.performanceMetrics.maxDrawdown.toFixed(2)}%
                      </div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-sm">Win Rate</span>
                      <div className="text-lg font-semibold text-text-primary">
                        {result.performanceMetrics.winRate.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-sm">Total Trades</span>
                    <div className="text-lg font-semibold text-text-primary">
                      {result.performanceMetrics.totalTrades}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-2">Performance Chart</h4>
                  <LineChart 
                    data={generateHistoricalData(result)} 
                    height={200}
                  />
                </div>
              </div>
            </DashboardCard>
          ))}
        </div>
      )}

      {backtestResults.length === 0 && (
        <DashboardCard>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No backtests yet</h3>
            <p className="text-text-secondary">Run your first backtest to validate your trading strategy</p>
          </div>
        </DashboardCard>
      )}
    </div>
  )
}