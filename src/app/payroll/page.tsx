'use client'

import { useState, useMemo } from 'react'
import { payrollRecords, type PayrollRecord } from '@/data/payroll'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import StatCard from '@/components/ui/StatCard'
import { useNotifications } from '@/context/NotificationContext'
import { formatCurrency } from '@/utils/formatters'
import {
  computeNetPay,
  computeLoanPayrollDeduction,
  type LoanRepaymentType,
} from '@/utils/payrollCalculations'

const STATUS_VARIANT: Record<PayrollRecord['status'], 'green' | 'blue' | 'yellow'> = {
  released: 'green',
  processed: 'blue',
  pending: 'yellow',
}

function getTotalDeductions(d: PayrollRecord['deductions']): number {
  return d.tax + d.sss + d.philhealth + d.pagibig + d.loans
}

export default function PayrollPage() {
  const { showToast } = useNotifications()
  const [selectedRecord, setSelectedRecord] = useState<PayrollRecord | null>(null)
  const [calculatorOpen, setCalculatorOpen] = useState(false)
  const [calcBasicSalary, setCalcBasicSalary] = useState('')
  const [calcOvertime, setCalcOvertime] = useState('')
  const [calcLoanAmount, setCalcLoanAmount] = useState('')
  const [calcLoanDuration, setCalcLoanDuration] = useState('')
  const [calcLoanType, setCalcLoanType] = useState<LoanRepaymentType>('monthly')

  const summary = useMemo(() => {
    const totalPayroll = payrollRecords.reduce((sum, p) => sum + p.netPay, 0)
    const totalDeductions = payrollRecords.reduce(
      (sum, p) => sum + getTotalDeductions(p.deductions),
      0
    )
    const processedCount = payrollRecords.filter((p) => p.status === 'processed').length
    const releasedCount = payrollRecords.filter((p) => p.status === 'released').length
    return { totalPayroll, totalDeductions, processedCount, releasedCount }
  }, [])

  const handleDownloadPayslip = () => {
    showToast('Payslip download is not yet implemented', 'info')
  }

  const computedLoanDeduction = useMemo(() => {
    const amount = parseFloat(calcLoanAmount) || 0
    const duration = parseFloat(calcLoanDuration) || 0
    return Math.round(computeLoanPayrollDeduction(amount, duration, calcLoanType))
  }, [calcLoanAmount, calcLoanDuration, calcLoanType])

  const computedResult = useMemo(() => {
    const basic = parseFloat(calcBasicSalary) || 0
    const ot = parseFloat(calcOvertime) || 0
    if (basic <= 0) return null
    return computeNetPay(basic, ot, computedLoanDeduction)
  }, [calcBasicSalary, calcOvertime, computedLoanDeduction])

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Payroll Management</h1>
          <button
            onClick={() => setCalculatorOpen(true)}
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Salary Calculator
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Payroll"
            value={formatCurrency(summary.totalPayroll)}
            icon={<span className="text-xl">₱</span>}
            color="bg-red-600"
          />
          <StatCard
            title="Total Deductions"
            value={formatCurrency(summary.totalDeductions)}
            icon={<span className="text-xl">−</span>}
            color="bg-neutral-900"
          />
          <StatCard
            title="Processed"
            value={summary.processedCount}
            icon={<span className="text-xl">✓</span>}
            color="bg-black"
          />
          <StatCard
            title="Released"
            value={summary.releasedCount}
            icon={<span className="text-xl">📤</span>}
            color="bg-red-600"
          />
        </div>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Payroll Records</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                  <th className="pb-3 font-medium">Employee</th>
                  <th className="pb-3 font-medium">Period</th>
                  <th className="pb-3 font-medium">Basic Salary</th>
                  <th className="pb-3 font-medium">OT</th>
                  <th className="pb-3 font-medium">Deductions</th>
                  <th className="pb-3 font-medium">Net Pay</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {payrollRecords.map((record) => (
                  <tr
                    key={record.id}
                    onClick={() => setSelectedRecord(record)}
                    className="cursor-pointer border-b border-gray-100 text-sm transition-colors hover:bg-gray-50"
                  >
                    <td className="py-3 font-medium text-gray-900">{record.employeeName}</td>
                    <td className="py-3 text-gray-600">{record.period}</td>
                    <td className="py-3 text-gray-600">
                      {formatCurrency(record.basicSalary)}
                    </td>
                    <td className="py-3 text-gray-600">
                      {formatCurrency(record.overtime)}
                    </td>
                    <td className="py-3 text-gray-600">
                      {formatCurrency(getTotalDeductions(record.deductions))}
                    </td>
                    <td className="py-3 font-medium text-gray-900">
                      {formatCurrency(record.netPay)}
                    </td>
                    <td className="py-3">
                      <Badge variant={STATUS_VARIANT[record.status]}>
                        {record.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Payslip Modal */}
      <Modal
        open={!!selectedRecord}
        onClose={() => setSelectedRecord(null)}
        title="Payslip Details"
        size="lg"
      >
        {selectedRecord && (
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500">Employee</p>
              <p className="text-lg font-semibold text-gray-900">
                {selectedRecord.employeeName}
              </p>
              <p className="text-sm text-gray-600">ID: {selectedRecord.employeeId}</p>
              <p className="text-sm text-gray-600">Period: {selectedRecord.period}</p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Earnings</h3>
              <div className="space-y-1 rounded-lg bg-gray-50 p-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Basic Salary</span>
                  <span className="font-medium">{formatCurrency(selectedRecord.basicSalary)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Overtime</span>
                  <span className="font-medium">{formatCurrency(selectedRecord.overtime)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Deductions</h3>
              <div className="space-y-1 rounded-lg bg-gray-50 p-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span>{formatCurrency(selectedRecord.deductions.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">SSS</span>
                  <span>{formatCurrency(selectedRecord.deductions.sss)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">PhilHealth</span>
                  <span>{formatCurrency(selectedRecord.deductions.philhealth)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Pag-IBIG</span>
                  <span>{formatCurrency(selectedRecord.deductions.pagibig)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Loans</span>
                  <span>{formatCurrency(selectedRecord.deductions.loans)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Net Pay</span>
                <span className="text-red-600">
                  {formatCurrency(selectedRecord.netPay)}
                </span>
              </div>
            </div>

            <button
              onClick={handleDownloadPayslip}
              className="w-full rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-700"
            >
              Download Payslip
            </button>
          </div>
        )}
      </Modal>

      {/* Salary Calculator Modal */}
      <Modal
        open={calculatorOpen}
        onClose={() => setCalculatorOpen(false)}
        title="Salary Calculator"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Basic Salary (₱)
            </label>
            <input
              type="number"
              value={calcBasicSalary}
              onChange={(e) => setCalcBasicSalary(e.target.value)}
              placeholder="e.g. 50000"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Overtime Pay (₱)
            </label>
            <input
              type="number"
              value={calcOvertime}
              onChange={(e) => setCalcOvertime(e.target.value)}
              placeholder="e.g. 5000"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>
          <div className="rounded-lg border border-gray-200 bg-gray-50/80 p-4 space-y-3">
            <p className="text-sm font-semibold text-gray-900">Loan</p>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Loan Amount (₱)
              </label>
              <input
                type="number"
                min={0}
                value={calcLoanAmount}
                onChange={(e) => setCalcLoanAmount(e.target.value)}
                placeholder="e.g. 24000"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Duration
              </label>
              <input
                type="number"
                min={1}
                value={calcLoanDuration}
                onChange={(e) => setCalcLoanDuration(e.target.value)}
                placeholder="e.g. 12"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                {calcLoanType === 'monthly'
                  ? 'Number of monthly installments'
                  : 'Loan term in years (withholding is spread per monthly payslip)'}
              </p>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Type
              </label>
              <select
                value={calcLoanType}
                onChange={(e) => setCalcLoanType(e.target.value as LoanRepaymentType)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-1 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Computed Loan Deduction</span>
                <span className="font-semibold text-gray-900 tabular-nums">
                  {formatCurrency(computedLoanDeduction)}
                </span>
              </div>
            </div>
          </div>

          {computedResult && (
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <h3 className="mb-3 text-sm font-medium text-gray-700">
                Computed Deductions & Net Pay
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>{formatCurrency(computedResult.tax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">SSS</span>
                  <span>{formatCurrency(computedResult.sss)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">PhilHealth</span>
                  <span>{formatCurrency(computedResult.philhealth)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pag-IBIG</span>
                  <span>{formatCurrency(computedResult.pagibig)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan</span>
                  <span>{formatCurrency(computedLoanDeduction)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 font-medium">
                  <span>Total Deductions</span>
                  <span>{formatCurrency(computedResult.totalDeductions)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-red-600">
                  <span>Net Pay</span>
                  <span>{formatCurrency(computedResult.netPay)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
