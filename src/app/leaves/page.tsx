'use client'

import { useState } from 'react'
import {
  leaveRequests as initialLeaveRequests,
  leaveBalances,
  type LeaveRequest,
  type LeaveType,
} from '@/data/leaves'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useAuth } from '@/context/AuthContext'
import { useNotifications } from '@/context/NotificationContext'
import { formatDate } from '@/utils/formatters'

const LEAVE_TYPES: LeaveType[] = ['vacation', 'sick', 'personal', 'maternity', 'paternity', 'emergency']

const STATUS_BADGE: Record<LeaveRequest['status'], 'yellow' | 'green' | 'red'> = {
  pending: 'yellow',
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

function getDaysBetween(start: string, end: string): number {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diffTime = endDate.getTime() - startDate.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
}

function getNextRequestId(requests: LeaveRequest[]): string {
  const max = requests.reduce((acc, r) => {
    const num = parseInt(r.id.replace('LV-', ''), 10)
    return isNaN(num) ? acc : Math.max(acc, num)
  }, 0)
  return `LV-${String(max + 1).padStart(3, '0')}`
}

export default function LeavesPage() {
  const { user } = useAuth()
  const { showToast } = useNotifications()

  if (!user) return null
  const [requests, setRequests] = useState<LeaveRequest[]>(initialLeaveRequests)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({
    employeeName: user?.role === 'employee' ? user.name : '',
    type: 'vacation' as LeaveType,
    startDate: '',
    endDate: '',
    reason: '',
  })

  const balance = leaveBalances.find((b) => b.employeeId === user?.id) ?? {
    employeeId: user.id,
    vacation: 15,
    sick: 10,
    personal: 5,
    emergency: 3,
    vacationUsed: 0,
    sickUsed: 0,
    personalUsed: 0,
    emergencyUsed: 0,
  }

  const canApprove = user.role === 'admin' || user.role === 'manager'

  const openModal = () => {
    setForm({
      employeeName: user.role === 'employee' ? user.name : '',
      type: 'vacation',
      startDate: '',
      endDate: '',
      reason: '',
    })
    setModalOpen(true)
  }

  const handleApprove = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' as const } : r))
    )
    showToast('Leave request approved', 'success')
  }

  const handleReject = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected' as const } : r))
    )
    showToast('Leave request rejected', 'info')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const days = getDaysBetween(form.startDate, form.endDate)
    const newRequest: LeaveRequest = {
      id: getNextRequestId(requests),
      employeeId: user.id,
      employeeName: form.employeeName || user.name,
      type: form.type,
      startDate: form.startDate,
      endDate: form.endDate,
      days,
      reason: form.reason,
      status: 'pending',
      appliedDate: new Date().toISOString().slice(0, 10),
    }
    setRequests((prev) => [newRequest, ...prev])
    showToast('Leave request submitted', 'success')
    setModalOpen(false)
  }

  const balanceCards = [
    { key: 'vacation', label: 'Vacation', total: balance.vacation, used: balance.vacationUsed },
    { key: 'sick', label: 'Sick', total: balance.sick, used: balance.sickUsed },
    { key: 'personal', label: 'Personal', total: balance.personal, used: balance.personalUsed },
    { key: 'emergency', label: 'Emergency', total: balance.emergency, used: balance.emergencyUsed },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Leave Management</h1>
        <button
          onClick={openModal}
          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          Request Leave
        </button>
      </div>

      {/* Leave balance cards */}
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

      {/* Leave requests table */}
      <Card padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Dates</th>
                <th className="px-6 py-4">Days</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Applied Date</th>
                {canApprove && <th className="px-6 py-4">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{req.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{req.employeeName}</td>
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
                  <td className="px-6 py-4 text-sm text-gray-600">{formatDate(req.appliedDate)}</td>
                  {canApprove && (
                    <td className="px-6 py-4">
                      {req.status === 'pending' && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleApprove(req.id)}
                            className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(req.id)}
                            className="text-sm font-medium text-red-600 hover:text-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {requests.length === 0 && (
          <p className="py-12 text-center text-gray-500">No leave requests yet.</p>
        )}
      </Card>

      {/* Request leave modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Request Leave"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee Name</label>
            <input
              type="text"
              value={form.employeeName}
              onChange={(e) => setForm((f) => ({ ...f, employeeName: e.target.value }))}
              readOnly={user.role === 'employee'}
              placeholder="Employee name"
              className={`w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none ${user.role === 'employee' ? 'bg-gray-50 cursor-default' : ''}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as LeaveType }))}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              {LEAVE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                required
                min={form.startDate}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
              rows={3}
              placeholder="Reason for leave"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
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
    </div>
  )
}
