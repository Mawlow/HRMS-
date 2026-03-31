'use client'

import { useState } from 'react'
import LoginFormCard from './LoginFormCard'

type LandingPageProps = {
  onSignInClick?: () => void
}

export default function LandingPage({ onSignInClick }: LandingPageProps) {
  const [showLoginModal, setShowLoginModal] = useState(false)

  const openLogin = () => setShowLoginModal(true)

  return (
    <div className="min-h-screen text-white overflow-hidden relative">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden
      >
        <source src="/FH-hrms.mp4" type="video/mp4" />
      </video>
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      {/* Diagonal stripe overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            125deg,
            transparent,
            transparent 80px,
            rgba(255,255,255,0.03) 80px,
            rgba(255,255,255,0.03) 160px
          )`,
        }}
      />

      {/* Login modal with blurred backdrop */}
      {showLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowLoginModal(false)}
            aria-hidden
          />
          <div className="relative z-10 flex items-center justify-center w-full max-w-md">
            <LoginFormCard onClose={() => setShowLoginModal(false)} />
          </div>
        </div>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2 border-b border-white/10">
          <div className="flex items-center">
            <img
              src="/FH-logo.png"
              alt="Filipino Homes"
              width={320}
              height={96}
              className="h-10 w-auto max-w-[min(100%,280px)] object-contain sm:h-12 sm:max-w-[320px]"
            />
          </div>
          <nav className="flex items-center">
            <button
              type="button"
              onClick={openLogin}
              className="rounded-lg border border-white/60 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Sign in
            </button>
          </nav>
        </header>

        {/* Hero */}
        <main id="home" className="flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Human Resource Management System
            </h1>
            <p className="font-outfit mt-4 text-xl sm:text-2xl font-semibold text-white/90">
              Streamline your workforce
            </p>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              Manage employees, attendance, payroll, leaves, and performance in one place. 
              FH-HRMS brings clarity and control to your HR operations with a modern, 
              easy-to-use platform.
            </p>
            <div className="mt-10">
              <button
                type="button"
                onClick={openLogin}
                className="rounded-xl border border-white/60 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
