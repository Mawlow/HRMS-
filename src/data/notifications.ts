export type Notification = {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'leave' | 'payroll'
  read: boolean
  date: string
}

export const notifications: Notification[] = [
  {
    id: 'NOTIF-001',
    title: 'Leave Approved',
    message: 'Your vacation leave for April 1-3 has been approved.',
    type: 'leave',
    read: false,
    date: '2025-03-18',
  },
  {
    id: 'NOTIF-002',
    title: 'Payroll Released',
    message: 'March 2025 payroll has been released. Check your payslip.',
    type: 'payroll',
    read: false,
    date: '2025-03-15',
  },
  {
    id: 'NOTIF-003',
    title: 'New Leave Request',
    message: 'Carlos Mendoza has submitted a personal leave request.',
    type: 'leave',
    read: false,
    date: '2025-03-18',
  },
  {
    id: 'NOTIF-004',
    title: 'Performance Review Due',
    message: 'Q1 2025 performance reviews are due by March 31.',
    type: 'warning',
    read: true,
    date: '2025-03-10',
  },
  {
    id: 'NOTIF-005',
    title: 'New Employee Onboarded',
    message: 'Sofia Cruz has joined the Human Resources department.',
    type: 'info',
    read: true,
    date: '2025-01-08',
  },
  {
    id: 'NOTIF-006',
    title: 'Payroll Processing',
    message: 'March 2025 payroll is being processed. Please verify deductions.',
    type: 'payroll',
    read: true,
    date: '2025-03-12',
  },
]
