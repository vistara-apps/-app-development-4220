import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('storysynth_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock login - in real app, this would call an API
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('storysynth_user', JSON.stringify(mockUser))
    return mockUser
  }

  const signup = async (email, password) => {
    // Mock signup - in real app, this would call an API
    return login(email, password)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('storysynth_user')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}