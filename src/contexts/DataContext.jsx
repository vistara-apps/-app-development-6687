import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data generators
const generateMockPriceData = () => {
  const data = []
  const now = new Date()
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: 42000 + Math.random() * 2000 - 1000,
      pnl: Math.random() * 200 - 100
    })
  }
  return data
}

const generateMockTrades = () => [
  {
    id: '1',
    symbol: 'BTC/USDT',
    side: 'buy',
    amount: 0.1,
    price: 42150,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'completed',
    pnl: 125.50
  },
  {
    id: '2',
    symbol: 'ETH/USDT',
    side: 'sell',
    amount: 2.5,
    price: 2650,
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    status: 'completed',
    pnl: -45.20
  },
  {
    id: '3',
    symbol: 'ADA/USDT',
    side: 'buy',
    amount: 1000,
    price: 0.45,
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    status: 'pending',
    pnl: 0
  }
]

export function DataProvider({ children }) {
  const [bots, setBots] = useState([
    {
      id: '1',
      name: 'Main Trading Bot',
      exchange: 'binance',
      strategyType: 'Grid Trading',
      status: 'active',
      pnl: 1247.85,
      winRate: 68.5,
      activeTrades: 3,
      uptime: 99.2,
      createdAt: new Date('2024-01-15')
    }
  ])

  const [analytics, setAnalytics] = useState({
    totalPnl: 1247.85,
    todayPnl: 125.50,
    winRate: 68.5,
    totalTrades: 147,
    activeBots: 1,
    uptime: 99.2
  })

  const [priceData, setPriceData] = useState(generateMockPriceData())
  const [recentTrades, setRecentTrades] = useState(generateMockTrades())
  const [backtestResults, setBacktestResults] = useState([])

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPriceData(generateMockPriceData())
      
      // Update analytics with slight variations
      setAnalytics(prev => ({
        ...prev,
        totalPnl: prev.totalPnl + (Math.random() * 20 - 10),
        todayPnl: prev.todayPnl + (Math.random() * 10 - 5)
      }))
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const addBot = (botConfig) => {
    const newBot = {
      id: Date.now().toString(),
      ...botConfig,
      status: 'active',
      pnl: 0,
      winRate: 0,
      activeTrades: 0,
      uptime: 100,
      createdAt: new Date()
    }
    setBots(prev => [...prev, newBot])
  }

  const updateBot = (botId, updates) => {
    setBots(prev => prev.map(bot => 
      bot.id === botId ? { ...bot, ...updates } : bot
    ))
  }

  const deleteBot = (botId) => {
    setBots(prev => prev.filter(bot => bot.id !== botId))
  }

  const runBacktest = async (config) => {
    // Simulate backtest processing
    const result = {
      id: Date.now().toString(),
      botId: config.botId,
      parameters: config,
      startDate: config.startDate,
      endDate: config.endDate,
      performanceMetrics: {
        totalReturn: Math.random() * 50 - 25,
        sharpeRatio: Math.random() * 2 + 0.5,
        maxDrawdown: Math.random() * 15 + 5,
        winRate: Math.random() * 40 + 50,
        totalTrades: Math.floor(Math.random() * 500 + 100)
      },
      createdAt: new Date()
    }
    
    setBacktestResults(prev => [result, ...prev])
    return result
  }

  const value = {
    bots,
    analytics,
    priceData,
    recentTrades,
    backtestResults,
    addBot,
    updateBot,
    deleteBot,
    runBacktest
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}