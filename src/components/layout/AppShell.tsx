'use client'

import { useState, ReactNode } from 'react'
import { useAuth } from '@/context/AuthContext'
import Sidebar from './Sidebar'
import Header from './Header'
import LandingPage from './LandingPage'
import ToastContainer from '@/components/ui/Toast'

export default function AppShell({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isLoggedIn) {
    return <LandingPage />
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-neutral-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}
