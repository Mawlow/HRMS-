'use client'

import { useMemo } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { employees } from '@/data/employees'
import { payrollRecords } from '@/data/payroll'
import Card from '@/components/ui/Card'
import StatCard from '@/components/ui/StatCard'
import { formatCurrency } from '@/utils/formatters'

// Rainbow palette for charts (ROYGBIV-style)
const CHART_COLORS = [
  '#EF4444', // red
  '#F97316', // orange
  '#F59E0B', // amber/yellow
  '#22C55E', // green
  '#3B82F6', // blue
  '#6366F1', // indigo
  '#8B5CF6', // violet
  '#EF4444', // fallback if more slices than palette
]

const MOCK_MONTHLY_ATTENDANCE = [
  { month: 'Sep', present: 92, absent: 3, late: 5 },
  { month: 'Oct', present: 95, absent: 2, late: 3 },
  { month: 'Nov', present: 91, absent: 4, late: 5 },
  { month: 'Dec', present: 93, absent: 2, late: 5 },
  { month: 'Jan', present: 96, absent: 1, late: 3 },
  { month: 'Feb', present: 94, absent: 3, late: 3 },
  { month: 'Mar', present: 97, absent: 1, late: 2 },
]

export default function AnalyticsPage() {
  const departmentDistribution = useMemo(() => {
    const counts: Record<string, number> = {}
    employees.forEach((e) => {
      counts[e.department] = (counts[e.department] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [])

  const payrollByDepartment = useMemo(() => {
    const empDeptMap = new Map(employees.map((e) => [e.id, e.department]))
    const totals: Record<string, number> = {}
    payrollRecords.forEach((p) => {
      const dept = empDeptMap.get(p.employeeId) || 'Unknown'
      totals[dept] = (totals[dept] || 0) + p.netPay
    })
    return Object.entries(totals).map(([name, value]) => ({ name, total: value }))
  }, [])

  const statusBreakdown = useMemo(() => {
    const active = employees.filter((e) => e.status === 'active').length
    const onLeave = employees.filter((e) => e.status === 'on-leave').length
    const resigned = employees.filter((e) => e.status === 'resigned').length
    return { active, onLeave, resigned }
  }, [])

  const totalPayroll = useMemo(
    () => payrollRecords.reduce((sum, p) => sum + p.netPay, 0),
    []
  )

  const handleExport = (chart: string) => {
    alert(`Export for ${chart} is not yet implemented.`)
  }

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Employees"
            value={employees.length}
            icon={<span className="text-xl">👥</span>}
            color="bg-red-600"
          />
          <StatCard
            title="Active"
            value={statusBreakdown.active}
            icon={<span className="text-xl">✓</span>}
            color="bg-black"
          />
          <StatCard
            title="On Leave"
            value={statusBreakdown.onLeave}
            icon={<span className="text-xl">🏖</span>}
            color="bg-neutral-900"
          />
          <StatCard
            title="Total Payroll"
            value={formatCurrency(totalPayroll)}
            icon={<span className="text-xl">₱</span>}
            color="bg-red-600"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Department Distribution
              </h2>
              <button
                onClick={() => handleExport('Department Distribution')}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Export
              </button>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percent }) =>
                      `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                  >
                    {departmentDistribution.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [v ?? 0, 'Employees']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Payroll by Department
              </h2>
              <button
                onClick={() => handleExport('Payroll by Department')}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Export
              </button>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={payrollByDepartment} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip formatter={(v) => [formatCurrency(Number(v ?? 0)), 'Net Pay']} />
                  <Bar dataKey="total" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Monthly Attendance Trend
              </h2>
              <button
                onClick={() => handleExport('Attendance Trend')}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Export
              </button>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_MONTHLY_ATTENDANCE} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="present"
                    stroke="#EF4444"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    name="Present"
                  />
                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke="#22C55E"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    name="Absent"
                  />
                  <Line
                    type="monotone"
                    dataKey="late"
                    stroke="#F59E0B"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    name="Late"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Employee Status Breakdown
              </h2>
              <button
                onClick={() => handleExport('Status Breakdown')}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Export
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between rounded-lg bg-neutral-100 p-4">
                <span className="font-medium text-neutral-900">Active</span>
                <span className="text-2xl font-bold text-neutral-900">
                  {statusBreakdown.active}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-neutral-100 p-4">
                <span className="font-medium text-neutral-900">On Leave</span>
                <span className="text-2xl font-bold text-neutral-900">
                  {statusBreakdown.onLeave}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-red-50 p-4">
                <span className="font-medium text-red-800">Resigned</span>
                <span className="text-2xl font-bold text-red-700">
                  {statusBreakdown.resigned}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
