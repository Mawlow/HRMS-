const TAX_BRACKETS = [
  { min: 0, max: 20833, rate: 0, base: 0 },
  { min: 20833, max: 33333, rate: 0.15, base: 0 },
  { min: 33333, max: 66667, rate: 0.20, base: 1875 },
  { min: 66667, max: 166667, rate: 0.25, base: 8541.80 },
  { min: 166667, max: 666667, rate: 0.30, base: 33541.80 },
  { min: 666667, max: Infinity, rate: 0.35, base: 183541.80 },
]

export function computeTax(monthlySalary: number): number {
  const bracket = TAX_BRACKETS.find(b => monthlySalary > b.min && monthlySalary <= b.max)
  if (!bracket) return 0
  return bracket.base + (monthlySalary - bracket.min) * bracket.rate
}

export function computeSSS(monthlySalary: number): number {
  if (monthlySalary >= 30000) return 1350
  if (monthlySalary >= 20000) return 900
  if (monthlySalary >= 10000) return 450
  return 225
}

export function computePhilHealth(monthlySalary: number): number {
  const rate = 0.05
  const share = (monthlySalary * rate) / 2
  return Math.min(share, 5000)
}

export function computePagibig(): number {
  return 200
}

/** Per monthly payslip loan withholding. `yearly` treats duration as years (annual share ÷ 12). */
export type LoanRepaymentType = 'monthly' | 'yearly'

export function computeLoanPayrollDeduction(
  loanAmount: number,
  duration: number,
  type: LoanRepaymentType
): number {
  if (loanAmount <= 0 || !Number.isFinite(loanAmount)) return 0
  if (duration < 1 || !Number.isFinite(duration)) return 0
  const n = duration
  if (type === 'monthly') {
    return loanAmount / n
  }
  return loanAmount / n / 12
}

export function computeNetPay(
  basicSalary: number,
  overtime: number,
  loans: number
): {
  tax: number
  sss: number
  philhealth: number
  pagibig: number
  totalDeductions: number
  netPay: number
} {
  const gross = basicSalary + overtime
  const tax = computeTax(gross)
  const sss = computeSSS(gross)
  const philhealth = computePhilHealth(gross)
  const pagibig = computePagibig()
  const totalDeductions = tax + sss + philhealth + pagibig + loans

  return {
    tax: Math.round(tax),
    sss,
    philhealth: Math.round(philhealth),
    pagibig,
    totalDeductions: Math.round(totalDeductions),
    netPay: Math.round(gross - totalDeductions),
  }
}
