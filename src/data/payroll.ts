export type PayrollRecord = {
  id: string
  employeeId: string
  employeeName: string
  period: string
  basicSalary: number
  overtime: number
  deductions: {
    tax: number
    sss: number
    philhealth: number
    pagibig: number
    loans: number
  }
  netPay: number
  status: 'processed' | 'pending' | 'released'
}

export const payrollRecords: PayrollRecord[] = [
  {
    id: 'PAY-001',
    employeeId: 'EMP-001',
    employeeName: 'Juan Dela Cruz',
    period: 'March 2025',
    basicSalary: 85000,
    overtime: 4250,
    deductions: { tax: 12750, sss: 1350, philhealth: 850, pagibig: 200, loans: 5000 },
    netPay: 69100,
    status: 'released',
  },
  {
    id: 'PAY-002',
    employeeId: 'EMP-002',
    employeeName: 'Maria Santos',
    period: 'March 2025',
    basicSalary: 75000,
    overtime: 0,
    deductions: { tax: 10500, sss: 1350, philhealth: 750, pagibig: 200, loans: 0 },
    netPay: 62200,
    status: 'released',
  },
  {
    id: 'PAY-003',
    employeeId: 'EMP-003',
    employeeName: 'Jose Reyes',
    period: 'March 2025',
    basicSalary: 60000,
    overtime: 3000,
    deductions: { tax: 7800, sss: 1350, philhealth: 600, pagibig: 200, loans: 2000 },
    netPay: 51050,
    status: 'processed',
  },
  {
    id: 'PAY-004',
    employeeId: 'EMP-004',
    employeeName: 'Ana Garcia',
    period: 'March 2025',
    basicSalary: 70000,
    overtime: 0,
    deductions: { tax: 9800, sss: 1350, philhealth: 700, pagibig: 200, loans: 0 },
    netPay: 57950,
    status: 'pending',
  },
  {
    id: 'PAY-005',
    employeeId: 'EMP-005',
    employeeName: 'Carlos Mendoza',
    period: 'March 2025',
    basicSalary: 55000,
    overtime: 2750,
    deductions: { tax: 6600, sss: 1350, philhealth: 550, pagibig: 200, loans: 3000 },
    netPay: 46050,
    status: 'processed',
  },
  {
    id: 'PAY-006',
    employeeId: 'EMP-006',
    employeeName: 'Patricia Lim',
    period: 'March 2025',
    basicSalary: 45000,
    overtime: 0,
    deductions: { tax: 4500, sss: 1350, philhealth: 450, pagibig: 200, loans: 0 },
    netPay: 38500,
    status: 'released',
  },
  {
    id: 'PAY-007',
    employeeId: 'EMP-007',
    employeeName: 'Roberto Tan',
    period: 'March 2025',
    basicSalary: 80000,
    overtime: 0,
    deductions: { tax: 11200, sss: 1350, philhealth: 800, pagibig: 200, loans: 10000 },
    netPay: 56450,
    status: 'released',
  },
  {
    id: 'PAY-008',
    employeeId: 'EMP-008',
    employeeName: 'Elena Rivera',
    period: 'March 2025',
    basicSalary: 90000,
    overtime: 0,
    deductions: { tax: 14400, sss: 1350, philhealth: 900, pagibig: 200, loans: 0 },
    netPay: 73150,
    status: 'processed',
  },
  {
    id: 'PAY-009',
    employeeId: 'EMP-010',
    employeeName: 'Sofia Cruz',
    period: 'March 2025',
    basicSalary: 35000,
    overtime: 1750,
    deductions: { tax: 2800, sss: 1350, philhealth: 350, pagibig: 200, loans: 0 },
    netPay: 32050,
    status: 'pending',
  },
]
