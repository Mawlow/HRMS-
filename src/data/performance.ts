export type KPI = {
  id: string
  employeeId: string
  employeeName: string
  category: string
  target: number
  actual: number
  unit: string
  period: string
}

export type Evaluation = {
  id: string
  employeeId: string
  employeeName: string
  reviewerId: string
  reviewerName: string
  period: string
  ratings: {
    quality: number
    productivity: number
    teamwork: number
    communication: number
    initiative: number
  }
  overallRating: number
  comments: string
  status: 'draft' | 'submitted' | 'acknowledged'
}

export const kpis: KPI[] = [
  { id: 'KPI-001', employeeId: 'EMP-001', employeeName: 'Juan Dela Cruz', category: 'Code Quality', target: 90, actual: 92, unit: '%', period: 'Q1 2025' },
  { id: 'KPI-002', employeeId: 'EMP-001', employeeName: 'Juan Dela Cruz', category: 'Sprint Completion', target: 100, actual: 85, unit: '%', period: 'Q1 2025' },
  { id: 'KPI-003', employeeId: 'EMP-002', employeeName: 'Maria Santos', category: 'Hiring Target', target: 10, actual: 8, unit: 'hires', period: 'Q1 2025' },
  { id: 'KPI-004', employeeId: 'EMP-002', employeeName: 'Maria Santos', category: 'Employee Satisfaction', target: 85, actual: 88, unit: '%', period: 'Q1 2025' },
  { id: 'KPI-005', employeeId: 'EMP-005', employeeName: 'Carlos Mendoza', category: 'Bug Resolution', target: 50, actual: 47, unit: 'bugs', period: 'Q1 2025' },
  { id: 'KPI-006', employeeId: 'EMP-006', employeeName: 'Patricia Lim', category: 'Sales Revenue', target: 500000, actual: 420000, unit: '₱', period: 'Q1 2025' },
  { id: 'KPI-007', employeeId: 'EMP-006', employeeName: 'Patricia Lim', category: 'Client Meetings', target: 20, actual: 22, unit: 'meetings', period: 'Q1 2025' },
  { id: 'KPI-008', employeeId: 'EMP-008', employeeName: 'Elena Rivera', category: 'Project Delivery', target: 5, actual: 5, unit: 'projects', period: 'Q1 2025' },
]

export const evaluations: Evaluation[] = [
  {
    id: 'EVAL-001',
    employeeId: 'EMP-001',
    employeeName: 'Juan Dela Cruz',
    reviewerId: 'EMP-008',
    reviewerName: 'Elena Rivera',
    period: 'Q1 2025',
    ratings: { quality: 5, productivity: 4, teamwork: 4, communication: 3, initiative: 5 },
    overallRating: 4.2,
    comments: 'Juan consistently delivers high-quality code. Could improve on cross-team communication.',
    status: 'submitted',
  },
  {
    id: 'EVAL-002',
    employeeId: 'EMP-005',
    employeeName: 'Carlos Mendoza',
    reviewerId: 'EMP-008',
    reviewerName: 'Elena Rivera',
    period: 'Q1 2025',
    ratings: { quality: 4, productivity: 3, teamwork: 5, communication: 4, initiative: 3 },
    overallRating: 3.8,
    comments: 'Carlos is a great team player. Needs to work on taking more initiative on tasks.',
    status: 'acknowledged',
  },
  {
    id: 'EVAL-003',
    employeeId: 'EMP-006',
    employeeName: 'Patricia Lim',
    reviewerId: 'EMP-007',
    reviewerName: 'Roberto Tan',
    period: 'Q1 2025',
    ratings: { quality: 4, productivity: 4, teamwork: 4, communication: 5, initiative: 4 },
    overallRating: 4.2,
    comments: 'Patricia has shown great improvement. Excellent client-facing skills.',
    status: 'draft',
  },
]
