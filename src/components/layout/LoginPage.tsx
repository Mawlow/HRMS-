'use client'

import LoginFormCard from './LoginFormCard'

type LoginPageProps = {
  onBackToHome?: () => void
}

export default function LoginPage({ onBackToHome }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="mb-4 text-sm text-white/60 hover:text-white transition-colors"
          >
            ← Back to home
          </button>
        )}
        <LoginFormCard />
      </div>
    </div>
  )
}
