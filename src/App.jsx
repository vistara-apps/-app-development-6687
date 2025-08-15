import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Bots from './pages/Bots'
import Backtesting from './pages/Backtesting'
import Settings from './pages/Settings'
import { AuthProvider } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bots" element={<Bots />} />
            <Route path="/backtesting" element={<Backtesting />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </DataProvider>
    </AuthProvider>
  )
}

export default App