import React from 'react'
import { Header } from './Header'

export const AppShell = ({ children, variant = 'default' }) => {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className={variant === 'dashboard' ? 'pt-0' : ''}>
        {children}
      </main>
    </div>
  )
}