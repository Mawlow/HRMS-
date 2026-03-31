'use client'

import { useNotifications } from '@/context/NotificationContext'

export default function ToastContainer() {
  const { toasts, removeToast } = useNotifications()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-lg shadow-lg text-sm font-medium text-white flex items-center gap-3 w-full min-w-0 sm:min-w-[280px] animate-slide-in ${
            toast.type === 'success' ? 'bg-black' :
            toast.type === 'error' ? 'bg-red-600' : 'bg-neutral-900'
          }`}
        >
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => removeToast(toast.id)} className="text-white/80 hover:text-white">
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
