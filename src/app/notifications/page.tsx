'use client'

import { useState } from 'react'
import { useNotifications } from '@/context/NotificationContext'
import Card from '@/components/ui/Card'
import { formatDate } from '@/utils/formatters'
import type { Notification } from '@/data/notifications'

type FilterTab = 'all' | 'unread' | 'leave' | 'payroll'

const ICON_STYLES: Record<Notification['type'], string> = {
  leave: 'text-blue-600',
  payroll: 'text-blue-600',
  warning: 'text-blue-600',
  info: 'text-blue-600',
  success: 'text-blue-600',
}

function NotificationIcon({ type }: { type: Notification['type'] }) {
  const baseClass = `w-5 h-5 flex-shrink-0 ${ICON_STYLES[type]}`
  if (type === 'leave')
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  if (type === 'payroll')
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  if (type === 'warning')
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  if (type === 'success')
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  return (
    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'leave', label: 'Leave' },
  { id: 'payroll', label: 'Payroll' },
]

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead } = useNotifications()
  const [filter, setFilter] = useState<FilterTab>('all')

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true
    if (filter === 'unread') return !n.read
    if (filter === 'leave') return n.type === 'leave'
    if (filter === 'payroll') return n.type === 'payroll'
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        <button
          onClick={markAllAsRead}
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-200 overflow-x-auto whitespace-nowrap">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              filter === tab.id
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card padding={false}>
        <ul className="divide-y divide-gray-100">
          {filtered.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => markAsRead(n.id)}
                className={`w-full flex items-start gap-4 px-6 py-4 text-left hover:bg-gray-50/80 transition-colors ${
                  !n.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="relative mt-0.5">
                  <NotificationIcon type={n.type} />
                  {!n.read && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-blue-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${!n.read ? 'text-blue-700' : 'text-gray-700'}`}>
                    {n.title}
                  </p>
                  <p className="mt-0.5 text-sm text-gray-500 line-clamp-2">{n.message}</p>
                  <p className="mt-1 text-xs text-gray-400">{formatDate(n.date)}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-gray-500">No notifications.</p>
        )}
      </Card>
    </div>
  )
}
