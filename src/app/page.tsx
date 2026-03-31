'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { employees } from '@/data/employees'
import { attendanceRecords } from '@/data/attendance'
import { leaveRequests, leaveBalances } from '@/data/leaves'
import { payrollRecords } from '@/data/payroll'
import StatCard from '@/components/ui/StatCard'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { formatCurrency, formatDate } from '@/utils/formatters'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

// Theme: red + black/gray only (avoid repeating same color)
const COLORS = [
  '#EF4444', // red
  '#F97316', // orange
  '#F59E0B', // yellow/amber
  '#22C55E', // green
  '#3B82F6', // blue
  '#6366F1', // indigo
  '#8B5CF6', // violet
]
const today = '2025-03-18'

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="8 13 12 17 16 9" />
    </svg>
  )
}

function IconClipboard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
      <path d="M9 9h6" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  )
}

function IconWallet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z" />
      <path d="M17 13a2 2 0 1 0 0-4" />
      <path d="M7 7V4a1 1 0 0 1 1-1h10" />
    </svg>
  )
}

function IconBell() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

function IconDashCircle() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  )
}

// ─── Admin Dashboard ────────────────────────────────────────────────
function AdminDashboard() {
  const totalEmployees = employees.length
  const presentToday = attendanceRecords.filter(
    r => r.date === today && ['present', 'late', 'half-day'].includes(r.status)
  ).length
  const pendingLeaves = leaveRequests.filter(l => l.status === 'pending').length
  const totalPayroll = payrollRecords.reduce((sum, p) => sum + p.netPay, 0)

  const dates = [...new Set(attendanceRecords.map(r => r.date))].sort().slice(-7)
  const attendanceData = dates.map(date => ({
    date: formatDate(date).split(' ').slice(0, 2).join(' '),
    present: attendanceRecords.filter(
      r => r.date === date && ['present', 'late', 'half-day'].includes(r.status)
    ).length,
    absent: attendanceRecords.filter(r => r.date === date && r.status === 'absent').length,
  }))

  const deptCounts = employees.reduce<Record<string, number>>((acc, e) => {
    acc[e.department] = (acc[e.department] || 0) + 1
    return acc
  }, {})
  const pieData = Object.entries(deptCounts).map(([name, value]) => ({ name, value }))

  const recentLeaves = [...leaveRequests]
    .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
    .slice(0, 5)

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={totalEmployees}
          icon={<IconUsers />}
          color="bg-red-600"
          change="+2 this month"
          changeType="up"
        />
        <StatCard
          title="Present Today"
          value={presentToday}
          icon={<IconCheck />}
          color="bg-black"
          change={`${Math.round((presentToday / totalEmployees) * 100)}% rate`}
          changeType="neutral"
        />
        <StatCard
          title="Pending Leaves"
          value={pendingLeaves}
          icon={<IconClipboard />}
          color="bg-neutral-900"
          change="Needs review"
          changeType="neutral"
        />
        <StatCard
          title="Total Payroll"
          value={formatCurrency(totalPayroll)}
          icon={<IconWallet />}
          color="bg-red-600"
          change="March 2025"
          changeType="neutral"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Attendance (Last 7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="present" fill="#22C55E" radius={[4, 4, 0, 0]} name="Present" />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Department Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Leave Requests</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => alert('Export mocked')}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Export
            </button>
            <button
              onClick={() => alert('Download mocked')}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Download
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Dates</th>
                <th className="pb-3 font-medium">Days</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentLeaves.map(leave => (
                <tr key={leave.id} className="border-b border-gray-100 text-sm">
                  <td className="py-3 font-medium text-gray-900">{leave.employeeName}</td>
                  <td className="py-3 text-gray-600 capitalize">{leave.type}</td>
                  <td className="py-3 text-gray-600">
                    {formatDate(leave.startDate)} – {formatDate(leave.endDate)}
                  </td>
                  <td className="py-3 text-gray-600">{leave.days}</td>
                  <td className="py-3">
                    <Badge variant={leave.status === 'approved' ? 'green' : leave.status === 'rejected' ? 'red' : 'yellow'}>
                      {leave.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

// ─── Manager Dashboard ──────────────────────────────────────────────
function ManagerDashboard({ department }: { department: string }) {
  const teamMembers = employees.filter(e => e.department === department && e.status !== 'resigned')
  const teamIds = teamMembers.map(e => e.id)

  const teamPresentToday = attendanceRecords.filter(
    r => r.date === today && teamIds.includes(r.employeeId) && ['present', 'late', 'half-day'].includes(r.status)
  ).length

  const teamLateToday = attendanceRecords.filter(
    r => r.date === today && teamIds.includes(r.employeeId) && r.status === 'late'
  ).length

  const teamPendingLeaves = leaveRequests.filter(
    l => teamIds.includes(l.employeeId) && l.status === 'pending'
  )

  const dates = [...new Set(attendanceRecords.map(r => r.date))].sort().slice(-7)
  const attendanceData = dates.map(date => ({
    date: formatDate(date).split(' ').slice(0, 2).join(' '),
    present: attendanceRecords.filter(
      r => r.date === date && teamIds.includes(r.employeeId) && ['present', 'late', 'half-day'].includes(r.status)
    ).length,
    absent: attendanceRecords.filter(
      r => r.date === date && teamIds.includes(r.employeeId) && r.status === 'absent'
    ).length,
  }))

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Team Members"
          value={teamMembers.length}
          icon={<IconUsers />}
          color="bg-red-600"
          change={department}
          changeType="neutral"
        />
        <StatCard
          title="Present Today"
          value={teamPresentToday}
          icon={<IconCheck />}
          color="bg-black"
          change={`of ${teamMembers.length} members`}
          changeType="neutral"
        />
        <StatCard
          title="Late Today"
          value={teamLateToday}
          icon={<IconClock />}
          color="bg-neutral-900"
        />
        <StatCard
          title="Pending Leaves"
          value={teamPendingLeaves.length}
          icon={<IconClipboard />}
          color="bg-red-600"
          change="Needs your review"
          changeType="neutral"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Team Attendance (Last 7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="present" fill="#22C55E" radius={[4, 4, 0, 0]} name="Present" />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Team Members</h2>
          <div className="space-y-3">
            {teamMembers.map(member => {
              const todayRecord = attendanceRecords.find(
                r => r.employeeId === member.id && r.date === today
              )
              return (
                <div key={member.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-red-50 text-red-700 rounded-full flex items-center justify-center text-xs font-bold">
                      {member.firstName[0]}{member.lastName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{member.firstName} {member.lastName}</p>
                      <p className="text-xs text-gray-500">{member.position}</p>
                    </div>
                  </div>
                  <Badge variant={
                    !todayRecord || todayRecord.status === 'absent' ? 'red' :
                    todayRecord.status === 'late' ? 'yellow' : 'green'
                  }>
                    {todayRecord ? todayRecord.status : 'absent'}
                  </Badge>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {teamPendingLeaves.length > 0 && (
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Pending Leave Requests</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                  <th className="pb-3 font-medium">Employee</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Dates</th>
                  <th className="pb-3 font-medium">Days</th>
                  <th className="pb-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {teamPendingLeaves.map(leave => (
                  <tr key={leave.id} className="border-b border-gray-100 text-sm">
                    <td className="py-3 font-medium text-gray-900">{leave.employeeName}</td>
                    <td className="py-3 text-gray-600 capitalize">{leave.type}</td>
                    <td className="py-3 text-gray-600">
                      {formatDate(leave.startDate)} – {formatDate(leave.endDate)}
                    </td>
                    <td className="py-3 text-gray-600">{leave.days}</td>
                    <td className="py-3">
                      <Link href="/leaves" className="text-sm text-red-600 hover:underline">
                        Review →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  )
}

// ─── Employee Dashboard ─────────────────────────────────────────────
function EmployeeDashboard({ userId }: { userId: string }) {
  const employee = employees.find(e => e.id === userId)
  const myPayroll = payrollRecords.find(p => p.employeeId === userId)
  const myLeaves = leaveRequests.filter(l => l.employeeId === userId)
  const myPendingLeaves = myLeaves.filter(l => l.status === 'pending').length

  const balance = leaveBalances.find(b => b.employeeId === userId)
  const vacationLeft = balance ? balance.vacation - balance.vacationUsed : 0
  const sickLeft = balance ? balance.sick - balance.sickUsed : 0

  const myAttendance = attendanceRecords.filter(r => r.employeeId === userId)
  const dates = [...new Set(myAttendance.map(r => r.date))].sort().slice(-7)
  const attendanceData = dates.map(date => {
    const rec = myAttendance.find(r => r.date === date)
    return {
      date: formatDate(date).split(' ').slice(0, 2).join(' '),
      hours: rec?.timeIn && rec?.timeOut ? getHoursDiff(rec.timeIn, rec.timeOut) : 0,
    }
  })

  const todayRecord = myAttendance.find(r => r.date === today)

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Status"
          value={todayRecord ? todayRecord.status.replace('-', ' ') : 'No record'}
          icon={todayRecord?.status === 'present' ? <IconCheck /> : todayRecord?.status === 'late' ? <IconClock /> : <IconDashCircle />}
          color={
            todayRecord?.status === 'present'
              ? 'bg-black'
              : todayRecord?.status === 'late'
                ? 'bg-red-600'
                : 'bg-neutral-300'
          }
          change={todayRecord?.timeIn ? `In: ${todayRecord.timeIn}` : ''}
          changeType="neutral"
        />
        <StatCard
          title="Vacation Days Left"
          value={vacationLeft}
          icon={<IconCalendar />}
          color="bg-red-600"
          change={`of ${balance?.vacation ?? 0} total`}
          changeType="neutral"
        />
        <StatCard
          title="Sick Days Left"
          value={sickLeft}
          icon={<IconHeart />}
          color="bg-red-400"
          change={`of ${balance?.sick ?? 0} total`}
          changeType="neutral"
        />
        <StatCard
          title="Net Pay"
          value={myPayroll ? formatCurrency(myPayroll.netPay) : '—'}
          icon={<IconWallet />}
          color="bg-red-600"
          change={myPayroll?.period ?? ''}
          changeType="neutral"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">My Work Hours (Last 7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} domain={[0, 12]} />
                <Tooltip />
                <Bar dataKey="hours" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">My Info</h2>
          {employee && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-red-50 text-red-700 rounded-full flex items-center justify-center text-lg font-bold">
                  {employee.firstName[0]}{employee.lastName[0]}
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">{employee.firstName} {employee.lastName}</p>
                  <p className="text-sm text-gray-500">{employee.position} · {employee.department}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Employee ID</p>
                  <p className="font-medium text-gray-900">{employee.id}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Status</p>
                  <Badge variant={employee.status === 'active' ? 'green' : 'yellow'}>{employee.status}</Badge>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="font-medium text-gray-900 truncate">{employee.email}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Hire Date</p>
                  <p className="font-medium text-gray-900">{formatDate(employee.hireDate)}</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">My Leave Requests</h2>
            {myPendingLeaves > 0 && (
              <Badge variant="yellow">{myPendingLeaves} pending</Badge>
            )}
          </div>
          {myLeaves.length === 0 ? (
            <p className="text-sm text-gray-500">No leave requests yet.</p>
          ) : (
            <div className="space-y-3">
              {myLeaves.slice(0, 5).map(leave => (
                <div key={leave.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 capitalize">{leave.type} Leave</p>
                    <p className="text-xs text-gray-500">{formatDate(leave.startDate)} – {formatDate(leave.endDate)} · {leave.days} day(s)</p>
                  </div>
                  <Badge variant={leave.status === 'approved' ? 'green' : leave.status === 'rejected' ? 'red' : 'yellow'}>
                    {leave.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
          <Link href="/self-service" className="inline-block mt-4 text-sm text-red-600 hover:underline">
            View all →
          </Link>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/self-service" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="w-10 h-10 flex items-center justify-center text-neutral-900">
                <IconUsers />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-900">My Profile</p>
                <p className="text-xs text-gray-500">View & update</p>
              </div>
            </Link>
            <Link href="/self-service" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="w-10 h-10 flex items-center justify-center text-neutral-900">
                <IconWallet />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-900">My Payslips</p>
                <p className="text-xs text-gray-500">View history</p>
              </div>
            </Link>
            <Link href="/self-service" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="w-10 h-10 flex items-center justify-center text-neutral-900">
                <IconCalendar />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-900">Apply Leave</p>
                <p className="text-xs text-gray-500">Request time off</p>
              </div>
            </Link>
            <Link href="/notifications" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="w-10 h-10 flex items-center justify-center text-neutral-900">
                <IconBell />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-900">Notifications</p>
                <p className="text-xs text-gray-500">View updates</p>
              </div>
            </Link>
          </div>
        </Card>
      </div>
    </>
  )
}

function getHoursDiff(timeIn: string, timeOut: string): number {
  const [inH, inM] = timeIn.split(':').map(Number)
  const [outH, outM] = timeOut.split(':').map(Number)
  return Math.max(0, Math.round(((outH * 60 + outM) - (inH * 60 + inM)) / 60))
}

// ─── Main Dashboard ─────────────────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth()

  if (!user) return null

  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }, [])

  const roleLabel = {
    admin: 'Admin Dashboard',
    manager: 'Manager Dashboard',
    employee: 'My Dashboard',
  }[user.role]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{roleLabel}</h1>
        <p className="text-sm text-gray-500 mt-1">{greeting}, {user.name.split(' ')[0]}</p>
      </div>

      {user.role === 'admin' && <AdminDashboard />}
      {user.role === 'manager' && <ManagerDashboard department={user.department} />}
      {user.role === 'employee' && <EmployeeDashboard userId={user.id} />}
    </div>
  )
}
