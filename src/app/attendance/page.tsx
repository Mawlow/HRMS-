'use client'

import { useState, useMemo } from 'react'
import { attendanceRecords, type AttendanceRecord } from '@/data/attendance'
import { employees } from '@/data/employees'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import StatCard from '@/components/ui/StatCard'
import { useNotifications } from '@/context/NotificationContext'
import { formatDate } from '@/utils/formatters'

const STATUS_VARIANT: Record<AttendanceRecord['status'], 'green' | 'yellow' | 'red' | 'blue'> = {
  present: 'green',
  late: 'yellow',
  absent: 'red',
  'half-day': 'blue',
}

export default function AttendancePage() {
  const { showToast } = useNotifications()
  const [records, setRecords] = useState<AttendanceRecord[]>(attendanceRecords)
  const [filterDate, setFilterDate] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [timeIn, setTimeIn] = useState('08:00')
  const [timeOut, setTimeOut] = useState('17:00')

  const filteredRecords = useMemo(() => {
    if (!filterDate) return records
    return records.filter((r) => r.date === filterDate)
  }, [records, filterDate])

  const summary = useMemo(() => {
    const present = filteredRecords.filter((r) => r.status === 'present' || r.status === 'half-day').length
    const late = filteredRecords.filter((r) => r.status === 'late').length
    const absent = filteredRecords.filter((r) => r.status === 'absent').length
    return { present, late, absent }
  }, [filteredRecords])

  const handleLogAttendance = () => {
    if (!selectedEmployee) {
      showToast('Please select an employee', 'error')
      return
    }
    const emp = employees.find((e) => e.id === selectedEmployee)
    if (!emp) return
    const employeeName = `${emp.firstName} ${emp.lastName}`
    const date = filterDate || new Date().toLocaleDateString('en-CA')
    const status: AttendanceRecord['status'] = timeIn > '09:00' ? 'late' : 'present'
    const newRecord: AttendanceRecord = {
      id: `ATT-${Date.now()}`,
      employeeId: emp.id,
      employeeName,
      date,
      timeIn,
      timeOut,
      status,
      overtime: 0,
      notes: '',
    }
    setRecords((prev) => [newRecord, ...prev])
    showToast('Attendance logged successfully', 'success')
    setSelectedEmployee('')
    setTimeIn('08:00')
    setTimeOut('17:00')
  }

  const now = new Date()
  const currentDateTime = now.toLocaleString('en-PH', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Attendance & Time Tracking</h1>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Log Attendance</h2>
          <p className="mb-4 text-sm text-gray-500">{currentDateTime}</p>
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Employee</label>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                <option value="">Select employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Time In</label>
              <input
                type="time"
                value={timeIn}
                onChange={(e) => setTimeIn(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Time Out</label>
              <input
                type="time"
                value={timeOut}
                onChange={(e) => setTimeOut(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>
            <button
              onClick={handleLogAttendance}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Log Attendance
            </button>
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Filter by Date</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Present"
            value={summary.present}
            icon={<span className="text-xl">✓</span>}
            color="bg-black"
          />
          <StatCard
            title="Late"
            value={summary.late}
            icon={<span className="text-xl">⏰</span>}
            color="bg-neutral-900"
          />
          <StatCard
            title="Absent"
            value={summary.absent}
            icon={<span className="text-xl">✗</span>}
            color="bg-red-600"
          />
        </div>

        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-sm text-gray-500">
                  <th className="px-6 py-3 font-medium">Employee Name</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Time In</th>
                  <th className="px-6 py-3 font-medium">Time Out</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">OT Hours</th>
                  <th className="px-6 py-3 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 text-sm">
                    <td className="px-6 py-3 font-medium text-gray-900">{record.employeeName}</td>
                    <td className="px-6 py-3 text-gray-600">{formatDate(record.date)}</td>
                    <td className="px-6 py-3 text-gray-600">{record.timeIn ?? '—'}</td>
                    <td className="px-6 py-3 text-gray-600">{record.timeOut ?? '—'}</td>
                    <td className="px-6 py-3">
                      <Badge variant={STATUS_VARIANT[record.status]}>
                        {record.status.replace('-', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-gray-600">{record.overtime}h</td>
                    <td className="px-6 py-3 text-gray-600">{record.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
