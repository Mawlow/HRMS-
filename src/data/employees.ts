export type Employee = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  department: string
  position: string
  status: 'active' | 'on-leave' | 'resigned'
  hireDate: string
  salary: number
  avatar: string
  documents: { name: string; type: string; date: string }[]
}

export const departments = [
  'Engineering',
  'Human Resources',
  'Marketing',
  'Finance',
  'Operations',
  'Sales',
]

export const positions = [
  'Software Engineer',
  'HR Manager',
  'Marketing Lead',
  'Accountant',
  'Operations Manager',
  'Sales Representative',
  'Senior Developer',
  'HR Assistant',
  'Financial Analyst',
  'Project Manager',
]

export const employees: Employee[] = [
  {
    id: 'EMP-001',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    email: 'juan.delacruz@company.com',
    phone: '+63 917 123 4567',
    address: '123 Rizal St, Makati City',
    department: 'Engineering',
    position: 'Senior Developer',
    status: 'active',
    hireDate: '2022-03-15',
    salary: 85000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2022-03-15' },
      { name: 'NBI Clearance', type: 'id', date: '2022-03-10' },
      { name: 'TIN Certificate', type: 'certificate', date: '2022-03-12' },
    ],
  },
  {
    id: 'EMP-002',
    firstName: 'Maria',
    lastName: 'Santos',
    email: 'maria.santos@company.com',
    phone: '+63 918 234 5678',
    address: '456 Bonifacio Ave, Taguig City',
    department: 'Human Resources',
    position: 'HR Manager',
    status: 'active',
    hireDate: '2021-06-01',
    salary: 75000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2021-06-01' },
      { name: 'SSS ID', type: 'id', date: '2021-05-28' },
    ],
  },
  {
    id: 'EMP-003',
    firstName: 'Jose',
    lastName: 'Reyes',
    email: 'jose.reyes@company.com',
    phone: '+63 919 345 6789',
    address: '789 Mabini St, Quezon City',
    department: 'Finance',
    position: 'Financial Analyst',
    status: 'active',
    hireDate: '2023-01-10',
    salary: 60000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2023-01-10' },
      { name: 'PhilHealth ID', type: 'id', date: '2023-01-08' },
    ],
  },
  {
    id: 'EMP-004',
    firstName: 'Ana',
    lastName: 'Garcia',
    email: 'ana.garcia@company.com',
    phone: '+63 920 456 7890',
    address: '321 Luna St, Manila',
    department: 'Marketing',
    position: 'Marketing Lead',
    status: 'on-leave',
    hireDate: '2022-08-20',
    salary: 70000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2022-08-20' },
    ],
  },
  {
    id: 'EMP-005',
    firstName: 'Carlos',
    lastName: 'Mendoza',
    email: 'carlos.mendoza@company.com',
    phone: '+63 921 567 8901',
    address: '654 Aguinaldo St, Pasig City',
    department: 'Engineering',
    position: 'Software Engineer',
    status: 'active',
    hireDate: '2023-05-15',
    salary: 55000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2023-05-15' },
      { name: 'Diploma', type: 'certificate', date: '2023-05-10' },
    ],
  },
  {
    id: 'EMP-006',
    firstName: 'Patricia',
    lastName: 'Lim',
    email: 'patricia.lim@company.com',
    phone: '+63 922 678 9012',
    address: '987 Del Pilar St, San Juan',
    department: 'Sales',
    position: 'Sales Representative',
    status: 'active',
    hireDate: '2023-09-01',
    salary: 45000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2023-09-01' },
    ],
  },
  {
    id: 'EMP-007',
    firstName: 'Roberto',
    lastName: 'Tan',
    email: 'roberto.tan@company.com',
    phone: '+63 923 789 0123',
    address: '147 Quezon Ave, Mandaluyong',
    department: 'Operations',
    position: 'Operations Manager',
    status: 'active',
    hireDate: '2021-11-10',
    salary: 80000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2021-11-10' },
      { name: 'PRC License', type: 'certificate', date: '2021-11-05' },
    ],
  },
  {
    id: 'EMP-008',
    firstName: 'Elena',
    lastName: 'Rivera',
    email: 'elena.rivera@company.com',
    phone: '+63 924 890 1234',
    address: '258 Roxas Blvd, Pasay City',
    department: 'Engineering',
    position: 'Project Manager',
    status: 'active',
    hireDate: '2022-02-14',
    salary: 90000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2022-02-14' },
      { name: 'PMP Certificate', type: 'certificate', date: '2022-02-10' },
    ],
  },
  {
    id: 'EMP-009',
    firstName: 'Miguel',
    lastName: 'Villanueva',
    email: 'miguel.villanueva@company.com',
    phone: '+63 925 901 2345',
    address: '369 Osmena St, Paranaque',
    department: 'Finance',
    position: 'Accountant',
    status: 'resigned',
    hireDate: '2021-04-20',
    salary: 50000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2021-04-20' },
      { name: 'Resignation Letter', type: 'contract', date: '2024-12-15' },
    ],
  },
  {
    id: 'EMP-010',
    firstName: 'Sofia',
    lastName: 'Cruz',
    email: 'sofia.cruz@company.com',
    phone: '+63 926 012 3456',
    address: '741 Magsaysay Ave, Las Pinas',
    department: 'Human Resources',
    position: 'HR Assistant',
    status: 'active',
    hireDate: '2024-01-08',
    salary: 35000,
    avatar: '',
    documents: [
      { name: 'Employment Contract', type: 'contract', date: '2024-01-08' },
    ],
  },
]
