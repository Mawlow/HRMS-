export type LeaveType = 'vacation' | 'sick' | 'personal' | 'maternity' | 'paternity' | 'emergency'

export type LeaveRequest = {
  id: string
  employeeId: string
  employeeName: string
  type: LeaveType
  startDate: string
  endDate: string
  days: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  appliedDate: string
}

export type LeaveBalance = {
  employeeId: string
  vacation: number
  sick: number
  personal: number
  emergency: number
  vacationUsed: number
  sickUsed: number
  personalUsed: number
  emergencyUsed: number
}

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'LV-001',
    employeeId: 'EMP-001',
    employeeName: 'Juan Dela Cruz',
    type: 'vacation',
    startDate: '2025-04-01',
    endDate: '2025-04-03',
    days: 3,
    reason: 'Family vacation to Boracay',
    status: 'approved',
    appliedDate: '2025-03-15',
  },
  {
    id: 'LV-002',
    employeeId: 'EMP-004',
    employeeName: 'Ana Garcia',
    type: 'sick',
    startDate: '2025-03-18',
    endDate: '2025-03-19',
    days: 2,
    reason: 'Flu and fever',
    status: 'approved',
    appliedDate: '2025-03-17',
  },
  {
    id: 'LV-003',
    employeeId: 'EMP-005',
    employeeName: 'Carlos Mendoza',
    type: 'personal',
    startDate: '2025-03-25',
    endDate: '2025-03-25',
    days: 1,
    reason: 'Personal errand',
    status: 'pending',
    appliedDate: '2025-03-18',
  },
  {
    id: 'LV-004',
    employeeId: 'EMP-006',
    employeeName: 'Patricia Lim',
    type: 'vacation',
    startDate: '2025-04-10',
    endDate: '2025-04-14',
    days: 5,
    reason: 'Out of town trip',
    status: 'pending',
    appliedDate: '2025-03-18',
  },
  {
    id: 'LV-005',
    employeeId: 'EMP-003',
    employeeName: 'Jose Reyes',
    type: 'emergency',
    startDate: '2025-03-12',
    endDate: '2025-03-12',
    days: 1,
    reason: 'Family emergency',
    status: 'approved',
    appliedDate: '2025-03-12',
  },
  {
    id: 'LV-006',
    employeeId: 'EMP-008',
    employeeName: 'Elena Rivera',
    type: 'sick',
    startDate: '2025-03-20',
    endDate: '2025-03-21',
    days: 2,
    reason: 'Dental surgery',
    status: 'pending',
    appliedDate: '2025-03-17',
  },
]

export const leaveBalances: LeaveBalance[] = [
  { employeeId: 'EMP-001', vacation: 15, sick: 10, personal: 5, emergency: 3, vacationUsed: 3, sickUsed: 1, personalUsed: 0, emergencyUsed: 0 },
  { employeeId: 'EMP-002', vacation: 15, sick: 10, personal: 5, emergency: 3, vacationUsed: 5, sickUsed: 2, personalUsed: 1, emergencyUsed: 0 },
  { employeeId: 'EMP-003', vacation: 12, sick: 10, personal: 5, emergency: 3, vacationUsed: 2, sickUsed: 0, personalUsed: 0, emergencyUsed: 1 },
  { employeeId: 'EMP-004', vacation: 15, sick: 10, personal: 5, emergency: 3, vacationUsed: 0, sickUsed: 4, personalUsed: 2, emergencyUsed: 0 },
  { employeeId: 'EMP-005', vacation: 10, sick: 10, personal: 5, emergency: 3, vacationUsed: 0, sickUsed: 1, personalUsed: 1, emergencyUsed: 0 },
  { employeeId: 'EMP-006', vacation: 10, sick: 10, personal: 5, emergency: 3, vacationUsed: 0, sickUsed: 0, personalUsed: 0, emergencyUsed: 0 },
  { employeeId: 'EMP-007', vacation: 15, sick: 10, personal: 5, emergency: 3, vacationUsed: 7, sickUsed: 3, personalUsed: 2, emergencyUsed: 1 },
  { employeeId: 'EMP-008', vacation: 15, sick: 10, personal: 5, emergency: 3, vacationUsed: 4, sickUsed: 2, personalUsed: 0, emergencyUsed: 0 },
  { employeeId: 'EMP-010', vacation: 8, sick: 10, personal: 5, emergency: 3, vacationUsed: 0, sickUsed: 0, personalUsed: 0, emergencyUsed: 0 },
]
