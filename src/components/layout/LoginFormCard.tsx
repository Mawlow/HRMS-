'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

type LoginFormCardProps = {
  onClose?: () => void
}

export default function LoginFormCard({ onClose }: LoginFormCardProps) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    const success = login(email, password)
    if (!success) {
      setError('Invalid email or password. Please try again.')
    }
  }

  const quickLogin = (role: 'admin' | 'manager' | 'employee') => {
    const creds = {
      admin: { email: 'admin@company.com', password: 'admin123' },
      manager: { email: 'manager@company.com', password: 'manager123' },
      employee: { email: 'employee@company.com', password: 'employee123' },
    }
    setEmail(creds[role].email)
    setPassword(creds[role].password)
    login(creds[role].email, creds[role].password)
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden w-full max-w-md relative">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      <div className="p-2 sm:p-3">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="rounded-2xl p-0">
            <img
              src="/FH-logo.png"
              alt="Filipino Homes"
              width={280}
              height={84}
              className="w-full max-w-[260px] h-auto max-h-14 object-contain mx-auto"
            />
          </div>
          <p className="text-white text-base sm:text-lg leading-snug">
            Human Resource Management System
          </p>
        </div>
      </div>

      <div className="p-7 sm:p-8">
        <div className="mb-6 text-center">
          <h2 id="login-modal-title" className="text-white text-lg font-semibold">Sign in</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modal-email" className="block text-sm font-medium text-white/80 mb-1">
              Email
            </label>
            <input
              id="modal-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="modal-password" className="block text-sm font-medium text-white/80 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="modal-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow pr-12"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-xs font-medium"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 text-red-200 text-sm px-4 py-2.5 rounded-xl border border-red-500/20">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2.75 rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors shadow-sm shadow-red-600/20"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 text-center mb-3">Quick login (demo)</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => quickLogin('admin')}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Admin (HR)
            </button>
            <button
              type="button"
              onClick={() => quickLogin('manager')}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Manager
            </button>
            <button
              type="button"
              onClick={() => quickLogin('employee')}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Employee
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
