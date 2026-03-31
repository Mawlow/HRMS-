export type JobPosting = {
  id: string
  title: string
  department: string
  type: 'full-time' | 'part-time' | 'contract'
  location: string
  postedDate: string
  status: 'open' | 'closed'
  applicants: number
}

export type Applicant = {
  id: string
  name: string
  email: string
  jobId: string
  jobTitle: string
  stage: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected'
  appliedDate: string
  notes: string
}

export const jobPostings: JobPosting[] = [
  {
    id: 'JOB-001',
    title: 'Frontend Developer',
    department: 'Engineering',
    type: 'full-time',
    location: 'Makati City',
    postedDate: '2025-03-01',
    status: 'open',
    applicants: 12,
  },
  {
    id: 'JOB-002',
    title: 'HR Coordinator',
    department: 'Human Resources',
    type: 'full-time',
    location: 'Taguig City',
    postedDate: '2025-02-20',
    status: 'open',
    applicants: 8,
  },
  {
    id: 'JOB-003',
    title: 'Marketing Assistant',
    department: 'Marketing',
    type: 'part-time',
    location: 'Remote',
    postedDate: '2025-03-05',
    status: 'open',
    applicants: 15,
  },
  {
    id: 'JOB-004',
    title: 'Financial Analyst',
    department: 'Finance',
    type: 'full-time',
    location: 'Quezon City',
    postedDate: '2025-01-15',
    status: 'closed',
    applicants: 20,
  },
]

export const applicants: Applicant[] = [
  { id: 'APP-001', name: 'Marco Bautista', email: 'marco.b@email.com', jobId: 'JOB-001', jobTitle: 'Frontend Developer', stage: 'interview', appliedDate: '2025-03-03', notes: 'Strong React experience' },
  { id: 'APP-002', name: 'Rica Hernandez', email: 'rica.h@email.com', jobId: 'JOB-001', jobTitle: 'Frontend Developer', stage: 'screening', appliedDate: '2025-03-05', notes: 'Fresh graduate, good portfolio' },
  { id: 'APP-003', name: 'Dennis Aquino', email: 'dennis.a@email.com', jobId: 'JOB-001', jobTitle: 'Frontend Developer', stage: 'applied', appliedDate: '2025-03-10', notes: '' },
  { id: 'APP-004', name: 'Lea Torres', email: 'lea.t@email.com', jobId: 'JOB-002', jobTitle: 'HR Coordinator', stage: 'offer', appliedDate: '2025-02-22', notes: '3 years HR experience' },
  { id: 'APP-005', name: 'Kevin Ramos', email: 'kevin.r@email.com', jobId: 'JOB-002', jobTitle: 'HR Coordinator', stage: 'interview', appliedDate: '2025-02-25', notes: 'Currently employed, available in 30 days' },
  { id: 'APP-006', name: 'Anna Pascual', email: 'anna.p@email.com', jobId: 'JOB-003', jobTitle: 'Marketing Assistant', stage: 'hired', appliedDate: '2025-03-06', notes: 'Excellent communication skills' },
  { id: 'APP-007', name: 'Ryan Gonzales', email: 'ryan.g@email.com', jobId: 'JOB-003', jobTitle: 'Marketing Assistant', stage: 'rejected', appliedDate: '2025-03-07', notes: 'Not enough experience' },
  { id: 'APP-008', name: 'Jasmine Flores', email: 'jasmine.f@email.com', jobId: 'JOB-001', jobTitle: 'Frontend Developer', stage: 'applied', appliedDate: '2025-03-12', notes: '' },
]
