'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type UserRole = 'admin' | 'manager' | 'employee'

export type User = {
  id: string
  name: string
  role: UserRole
  email: string
  department: string
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  switchRole: (role: UserRole) => void
}

const mockUsers: Record<UserRole, User> = {
  admin: {
    id: 'EMP-002',
    name: 'Maria Santos',
    role: 'admin',
    email: 'maria.santos@company.com',
    department: 'Human Resources',
  },
  manager: {
    id: 'EMP-008',
    name: 'Elena Rivera',
    role: 'manager',
    email: 'elena.rivera@company.com',
    department: 'Engineering',
  },
  employee: {
    id: 'EMP-001',
    name: 'Juan Dela Cruz',
    role: 'employee',
    email: 'juan.delacruz@company.com',
    department: 'Engineering',
  },
}

// Mock credentials for login
const mockCredentials = [
  { email: 'admin@company.com', password: 'admin123', role: 'admin' as UserRole },
  { email: 'manager@company.com', password: 'manager123', role: 'manager' as UserRole },
  { email: 'employee@company.com', password: 'employee123', role: 'employee' as UserRole },
  { email: 'maria.santos@company.com', password: 'password', role: 'admin' as UserRole },
  { email: 'elena.rivera@company.com', password: 'password', role: 'manager' as UserRole },
  { email: 'juan.delacruz@company.com', password: 'password', role: 'employee' as UserRole },
]

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (email: string, password: string): boolean => {
    const match = mockCredentials.find(
      c => c.email.toLowerCase() === email.toLowerCase() && c.password === password
    )
    if (match) {
      setUser(mockUsers[match.role])
      return true
    }
    return false
  }

  const logout = () => setUser(null)

  const switchRole = (role: UserRole) => setUser(mockUsers[role])

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
