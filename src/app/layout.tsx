import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/context/AuthContext'
import { NotificationProvider } from '@/context/NotificationContext'
import AppShell from '@/components/layout/AppShell'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HRMS - Human Resource Management System',
  description: 'A modern HR management system for managing employees, attendance, payroll, and more.',
  // public/favicon.ico only — do not add src/app/favicon.ico (Next bundles it and overrides public).
  // Query string busts browser cache when you replace the file (bump when updating the asset).
  icons: {
    icon: [{ url: '/favicon.ico?v=3', type: 'image/x-icon' }],
    shortcut: '/favicon.ico?v=3',
    apple: '/favicon.ico?v=3',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={geist.className}>
        <AuthProvider>
          <NotificationProvider>
            <AppShell>{children}</AppShell>
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
