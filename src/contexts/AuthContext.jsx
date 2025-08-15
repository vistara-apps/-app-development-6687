import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    id: '1',
    email: 'trader@example.com',
    subscriptionTier: 'free',
    createdAt: new Date('2024-01-01')
  })

  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = async (email, password) => {
    // Simulate API call
    setIsAuthenticated(true)
    setUser({
      id: '1',
      email,
      subscriptionTier: 'free',
      createdAt: new Date()
    })
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  const upgradeSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }))
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    upgradeSubscription
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}