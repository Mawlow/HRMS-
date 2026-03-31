'use client'

import { useState, useMemo, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useNotifications } from '@/context/NotificationContext'
import { employees } from '@/data/employees'
import { payrollRecords } from '@/data/payroll'
import {
  leaveRequests,
  leaveBalances,
  type LeaveRequest,
  type LeaveType,
} from '@/data/leaves'
import { attendanceRecords } from '@/data/attendance'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { formatCurrency, formatDate } from '@/utils/formatters'

type Tab = 'profile' | 'payslips' | 'leaves' | 'attendance'

const STATUS_BADGE: Record<string, 'green' | 'red' | 'yellow' | 'blue' | 'gray'> = {
  processed: 'blue',
  pending: 'yellow',
  released: 'green',
  approved: 'green',
  rejected: 'red',
}

const LEAVE_TYPE_BADGE: Record<LeaveType, 'blue' | 'red' | 'purple' | 'green' | 'gray'> = {
  vacation: 'blue',
  sick: 'red',
  personal: 'purple',
  maternity: 'green',
  paternity: 'green',
  emergency: 'gray',
}

const ATTENDANCE_BADGE: Record<string, 'green' | 'red' | 'yellow' | 'gray'> = {
  present: 'green',
  late: 'yellow',
  absent: 'red',
  'half-day': 'gray',
}

function getDaysBetween(start: string, end: string): number {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diffTime = endDate.getTime() - startDate.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
}

function getNextLeaveId(requests: LeaveRequest[]): string {
  const max = requests.reduce((acc, r) => {
    const num = parseInt(r.id.replace('LV-', ''), 10)
    return isNaN(num) ? acc : Math.max(acc, num)
  }, 0)
  return `LV-${String(max + 1).padStart(3, '0')}`
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'payslips', label: 'Payslips' },
  { id: 'leaves', label: 'Leaves' },
  { id: 'attendance', label: 'Attendance' },
]

export default function SelfServicePage() {
  const { user } = useAuth()
  const { showToast } = useNotifications()
  const [activeTab, setActiveTab] = useState<Tab>('profile')

  if (!user) return null

  const employee = useMemo(
    () => employees.find((e) => e.id === user.id),
    [user.id]
  )

  const [profile, setProfile] = useState({
    name: employee ? `${employee.firstName} ${employee.lastName}` : user.name,
    email: employee?.email ?? user.email,
    phone: employee?.phone ?? '',
    address: employee?.address ?? '',
  })

  useEffect(() => {
    const emp = employees.find((e) => e.id === user.id)
    setProfile({
      name: emp ? `${emp.firstName} ${emp.lastName}` : user.name,
      email: emp?.email ?? user.email,
      phone: emp?.phone ?? '',
      address: emp?.address ?? '',
    })
  }, [user.id, user.name, user.email])

  const [payslipModal, setPayslipModal] = useState<typeof payrollRecords[0] | null>(null)
  const [leaveModalOpen, setLeaveModalOpen] = useState(false)
  const [leaveForm, setLeaveForm] = useState({
    type: 'vacation' as LeaveType,
    startDate: '',
    endDate: '',
    reason: '',
  })

  const myPayroll = useMemo(
    () => payrollRecords.filter((p) => p.employeeId === user.id),
    [user.id]
  )

  const [myLeaveRequests, setMyLeaveRequests] = useState<LeaveRequest[]>(() =>
    leaveRequests.filter((l) => l.employeeId === user.id)
  )

  useEffect(() => {
    setMyLeaveRequests(leaveRequests.filter((l) => l.employeeId === user.id))
  }, [user.id])

  const myLeaves = myLeaveRequests

  const myBalance = useMemo(
    () =>
      leaveBalances.find((b) => b.employeeId === user.id) ?? {
        employeeId: user.id,
        vacation: 15,
        sick: 10,
        personal: 5,
        emergency: 3,
        vacationUsed: 0,
        sickUsed: 0,
        personalUsed: 0,
        emergencyUsed: 0,
      },
    [user.id]
  )

  const myAttendance = useMemo(
    () =>
      attendanceRecords
        .filter((a) => a.employeeId === user.id)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [user.id]
  )

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault()
    showToast('Profile updated successfully', 'success')
  }

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const days = getDaysBetween(leaveForm.startDate, leaveForm.endDate)
    const newRequest: LeaveRequest = {
      id: getNextLeaveId(myLeaveRequests),
      employeeId: user.id,
      employeeName: user.name,
      type: leaveForm.type,
      startDate: leaveForm.startDate,
      endDate: leaveForm.endDate,
      days,
      reason: leaveForm.reason,
      status: 'pending',
      appliedDate: new Date().toISOString().slice(0, 10),
    }
    setMyLeaveRequests((prev) => [newRequest, ...prev])
    showToast('Leave request submitted', 'success')
    setLeaveModalOpen(false)
    setLeaveForm({ type: 'vacation', startDate: '', endDate: '', reason: '' })
  }

  const openLeaveModal = () => {
    setLeaveForm({ type: 'vacation', startDate: '', endDate: '', reason: '' })
    setLeaveModalOpen(true)
  }

  const balanceCards = [
    { key: 'vacation', label: 'Vacation', total: myBalance.vacation, used: myBalance.vacationUsed },
    { key: 'sick', label: 'Sick', total: myBalance.sick, used: myBalance.sickUsed },
    { key: 'personal', label: 'Personal', total: myBalance.personal, used: myBalance.personalUsed },
    { key: 'emergency', label: 'Emergency', total: myBalance.emergency, used: myBalance.emergencyUsed },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Employee Self-Service</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-4 sm:gap-6 overflow-x-auto whitespace-nowrap">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Profile Section */}
      {activeTab === 'profile' && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">My Profile</h2>
          <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+63 9XX XXX XXXX"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                value={profile.address}
                onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
                rows={2}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            >
              Update Profile
            </button>
          </form>
        </Card>
      )}

      {/* Payslips Section */}
      {activeTab === 'payslips' && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">My Payslips</h2>
          <div className="space-y-3">
            {myPayroll.length === 0 ? (
              <p className="text-gray-500 py-4">No payroll records found.</p>
            ) : (
              myPayroll.map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between py-3 px-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="font-medium text-gray-900">{record.period}</p>
                    <p className="text-sm text-gray-500">
                      Net Pay: {formatCurrency(record.netPay)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={STATUS_BADGE[record.status] ?? 'gray'}>
                      {record.status}
                    </Badge>
                    <button
                      onClick={() => setPayslipModal(record)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

      {/* Payslip Detail Modal */}
      <Modal
        open={!!payslipModal}
        onClose={() => setPayslipModal(null)}
        title={payslipModal ? `Payslip - ${payslipModal.period}` : 'Payslip'}
        size="md"
      >
        {payslipModal && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <p className="text-gray-500">Employee</p>
              <p className="font-medium">{payslipModal.employeeName}</p>
              <p className="text-gray-500">Period</p>
              <p className="font-medium">{payslipModal.period}</p>
              <p className="text-gray-500">Basic Salary</p>
              <p className="font-medium">{formatCurrency(payslipModal.basicSalary)}</p>
              <p className="text-gray-500">Overtime</p>
              <p className="font-medium">{formatCurrency(payslipModal.overtime)}</p>
              <p className="text-gray-500">Tax</p>
              <p className="font-medium">-{formatCurrency(payslipModal.deductions.tax)}</p>
              <p className="text-gray-500">SSS</p>
              <p className="font-medium">-{formatCurrency(payslipModal.deductions.sss)}</p>
              <p className="text-gray-500">PhilHealth</p>
              <p className="font-medium">-{formatCurrency(payslipModal.deductions.philhealth)}</p>
              <p className="text-gray-500">Pag-IBIG</p>
              <p className="font-medium">-{formatCurrency(payslipModal.deductions.pagibig)}</p>
              <p className="text-gray-500">Loans</p>
              <p className="font-medium">-{formatCurrency(payslipModal.deductions.loans)}</p>
            </div>
            <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
              <p className="font-semibold text-gray-900">Net Pay</p>
              <p className="text-lg font-bold text-red-600">
                {formatCurrency(payslipModal.netPay)}
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* Leaves Section */}
      {activeTab === 'leaves' && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-900">My Leaves</h2>
            <button
              onClick={openLeaveModal}
              className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            >
              Apply for Leave
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {balanceCards.map(({ key, label, total, used }) => (
              <Card key={key} className="text-center">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{label}</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {used} <span className="text-gray-400 font-normal">/ {total}</span>
                </p>
                <p className="mt-1 text-xs text-gray-500">days used</p>
              </Card>
            ))}
          </div>

          <Card padding={false}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50/50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Dates</th>
                    <th className="px-6 py-4">Days</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Applied</th>
                  </tr>
                </thead>
                <tbody>
                  {myLeaves.map((req) => (
                    <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="px-6 py-4">
                        <Badge variant={LEAVE_TYPE_BADGE[req.type]}>
                          {req.type.charAt(0).toUpperCase() + req.type.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDate(req.startDate)} – {formatDate(req.endDate)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{req.days}</td>
                      <td className="px-6 py-4">
                        <Badge variant={STATUS_BADGE[req.status]}>{req.status}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDate(req.appliedDate)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {myLeaves.length === 0 && (
              <p className="py-12 text-center text-gray-500">No leave requests yet.</p>
            )}
          </Card>
        </>
      )}

      {/* Leave Request Modal */}
      <Modal
        open={leaveModalOpen}
        onClose={() => setLeaveModalOpen(false)}
        title="Apply for Leave"
        size="md"
      >
        <form onSubmit={handleLeaveSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
            <select
              value={leaveForm.type}
              onChange={(e) => setLeaveForm((f) => ({ ...f, type: e.target.value as LeaveType }))}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="vacation">Vacation</option>
              <option value="sick">Sick</option>
              <option value="personal">Personal</option>
              <option value="emergency">Emergency</option>
              <option value="maternity">Maternity</option>
              <option value="paternity">Paternity</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={leaveForm.startDate}
                onChange={(e) => setLeaveForm((f) => ({ ...f, startDate: e.target.value }))}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                value={leaveForm.endDate}
                onChange={(e) => setLeaveForm((f) => ({ ...f, endDate: e.target.value }))}
                required
                min={leaveForm.startDate}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea
              value={leaveForm.reason}
              onChange={(e) => setLeaveForm((f) => ({ ...f, reason: e.target.value }))}
              rows={3}
              placeholder="Reason for leave"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setLeaveModalOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>

      {/* Attendance Section */}
      {activeTab === 'attendance' && (
        <Card padding={false}>
          <h2 className="text-lg font-semibold text-gray-900 px-6 py-4 border-b border-gray-100">
            My Attendance
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Time In</th>
                  <th className="px-6 py-4">Time Out</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Overtime</th>
                  <th className="px-6 py-4">Notes</th>
                </tr>
              </thead>
              <tbody>
                {myAttendance.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {record.timeIn ?? '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {record.timeOut ?? '—'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={ATTENDANCE_BADGE[record.status] ?? 'gray'}>
                        {record.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {record.overtime > 0 ? `${record.overtime}h` : '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-[150px] truncate">
                      {record.notes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {myAttendance.length === 0 && (
            <p className="py-12 text-center text-gray-500">No attendance records found.</p>
          )}
        </Card>
      )}
    </div>
  )
}
