'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

function IconDashboard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 8h10M7 12h4M7 16h10" />
    </svg>
  )
}

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconBeach() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M22 12l-10 10L2 12l10-10 10 10Z" />
      <path d="M12 3v18" opacity="0.25" />
    </svg>
  )
}

function IconWallet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z" />
      <path d="M16 13a2 2 0 1 0 0-4" />
      <path d="M7 7V4a1 1 0 0 1 1-1h10" />
    </svg>
  )
}

function IconRecruit() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="3" />
      <path d="M20 8v6" />
      <path d="M23 11h-6" />
    </svg>
  )
}

function IconPerformance() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <polyline points="3 17 9 11 13 15 21 7" />
      <path d="M21 7v6h-6" />
    </svg>
  )
}

function IconSelfService() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function IconDocuments() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h6" />
    </svg>
  )
}

function IconBenefits() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M20.59 13.41A2 2 0 0 0 19 12h-1l.59 1.41A2 2 0 0 1 17 16h-1l3-8h1a2 2 0 0 1 1 2Z" opacity="0.25" />
      <path d="M4 12h16" />
      <path d="M6 12l6 10 6-10" />
    </svg>
  )
}

function IconAnalytics() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="M8 14l2-2 3 3 5-7" />
    </svg>
  )
}

function IconNotifications() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

const navItems = [
  { href: '/', label: 'Dashboard', icon: <IconDashboard /> },
  { href: '/notifications', label: 'Notifications', icon: <IconNotifications /> },
  { href: '/employees', label: 'Employees', icon: <IconUsers /> },
  { href: '/attendance', label: 'Attendance', icon: <IconClock /> },
  { href: '/leaves', label: 'Leaves', icon: <IconBeach /> },
  { href: '/payroll', label: 'Payroll', icon: <IconWallet /> },
  { href: '/recruitment', label: 'Recruitment', icon: <IconRecruit /> },
  { href: '/performance', label: 'Performance', icon: <IconPerformance /> },
  { href: '/self-service', label: 'Self Service', icon: <IconSelfService /> },
  { href: '/documents', label: 'Documents', icon: <IconDocuments /> },
  { href: '/benefits', label: 'Benefits', icon: <IconBenefits /> },
  { href: '/analytics', label: 'Analytics', icon: <IconAnalytics /> },
]

type SidebarProps = {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  if (!user) return null

  const visibleItems = navItems.filter(item => {
    if (user.role === 'employee') {
      return ['/', '/self-service', '/notifications'].includes(item.href)
    }
    if (user.role === 'manager') {
      return item.href !== '/payroll' && item.href !== '/recruitment' && item.href !== '/benefits'
    }
    return true
  })

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside className={`
        fixed top-0 left-0 z-40 h-screen w-64 bg-black text-white transition-transform duration-200
        lg:translate-x-0 lg:static lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col
      `}>
        <div className="px-4 py-2">
          <div className="flex flex-col items-center gap-1 w-full">
            <img
              src="/FH-logo.png"
              alt="Filipino Homes"
              width={280}
              height={84}
              className="w-full max-w-[220px] h-auto max-h-11 object-contain flex-shrink-0"
            />
            <p className="font-outfit font-bold text-white text-[13px] text-center leading-none tracking-wide">
              Human Resource Management System
            </p>
          </div>
        </div>

        <nav
          className="px-3 py-4 space-y-1 overflow-y-auto flex-1 min-h-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleItems.map(item => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                <span className="flex items-center justify-center">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="px-4 py-3 border-t border-neutral-800 bg-black space-y-3 flex-none relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-neutral-400 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
