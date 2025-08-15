import React, { useState } from 'react'
import { DashboardCard } from '../components/DashboardCard'
import { LineChart } from '../components/LineChart'
import { DataTable } from '../components/DataTable'
import { Play, Download, TrendingUp } from 'lucide-react'

// Mock data
const backtestResults = [
  { date: '2024-01-01', portfolio: 10000 },
  { date: '2024-01-02', portfolio: 10250 },
  { date: '2024-01-03', portfolio: 10100 },
  { date: '2024-01-04', portfolio: 10400 },
  { date: '2024-01-05', portfolio: 10600 },
  { date: '2024-01-06', portfolio: 10450 },
  { date: '2024-01-07', portfolio: 10800 },
]

const previousTests = [
  { 
    id: 1, 
    name: 'BTC Scalping Strategy', 
    period: '2023-01-01 to 2023-12-31',
    returns: '+18.5%',
    sharpe: '1.42',
    maxDrawdown: '12.3%',
    date: '2024-01-15'
  },
  { 
    id: 2, 
    name: 'ETH Grid Bot', 
    period: '2023-06-01 to 2023-12-31',
    returns: '+24.7%',
    sharpe: '1.67',
    maxDrawdown: '8.9%',
    date: '2024-01-10'
  },
]

const testColumns = [
  { key: 'name', header: 'Strategy Name' },
  { key: 'period', header: 'Test Period' },
  { 
    key: 'returns', 
    header: 'Returns',
    render: (value) => (
      <span className="text-accent">{value}</span>
    )
  },
  { key: 'sharpe', header: 'Sharpe Ratio' },
  { key: 'maxDrawdown', header: 'Max Drawdown' },
  { key: 'date', header: 'Run Date' },
  {
    key: 'actions',
    header: 'Actions',
    render: () => (
      <button className="p-1 hover:bg-bg rounded transition-colors">
        <Download className="h-4 w-4 text-text-secondary" />
      </button>
    )
  },
]

export function Backtesting() {
  const [isRunning, setIsRunning] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const runBacktest = () => {
    setIsRunning(true)
    // Simulate backtest running
    setTimeout(() => {
      setIsRunning(false)
      setShowResults(true)
    }, 3000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Backtesting</h1>
        <p className="text-text-secondary mt-2">Test your trading strategies on historical data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Backtest Configuration</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Strategy
                </label>
                <select className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>BTC Scalping</option>
                  <option>ETH Grid Trading</option>
                  <option>DCA Strategy</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="2023-01-01"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="2023-12-31"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Initial Capital
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="10000"
                  placeholder="Enter amount in USD"
                />
              </div>

              <button
                onClick={runBacktest}
                disabled={isRunning}
                className="w-full flex items-center justify-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play className="h-4 w-4 mr-2" />
                {isRunning ? 'Running...' : 'Run Backtest'}
              </button>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2">
          {isRunning && (
            <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700 text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-text-primary">Running Backtest...</h3>
              <p className="text-text-secondary">This may take a few moments</p>
            </div>
          )}

          {showResults && !isRunning && (
            <div className="space-y-6">
              {/* Results Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="Total Return"
                  value="+18.5%"
                  icon={TrendingUp}
                  variant="highlight"
                />
                <DashboardCard
                  title="Sharpe Ratio"
                  value="1.42"
                />
                <DashboardCard
                  title="Max Drawdown"
                  value="12.3%"
                />
              </div>

              {/* Performance Chart */}
              <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-700">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Portfolio Value Over Time</h3>
                <LineChart
                  data={backtestResults}
                  xKey="date"
                  yKey="portfolio"
                  color="hsl(160, 70%, 45%)"
                />
              </div>
            </div>
          )}

          {!showResults && !isRunning && (
            <div className="bg-surface rounded-lg p-8 shadow-card border border-gray-700 text-center">
              <div className="mb-4">
                <Play className="h-16 w-16 text-text-secondary mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Ready to Start</h3>
              <p className="text-text-secondary">Configure your backtest parameters and click "Run Backtest" to begin</p>
            </div>
          )}
        </div>
      </div>

      {/* Previous Tests */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-4">Previous Backtests</h2>
        <DataTable
          columns={testColumns}
          data={previousTests}
          variant="scrollable"
        />
      </div>
    </div>
  )
}